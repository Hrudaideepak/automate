import urllib.request
import json
import random
import time

def generate_image(prompt_text):
    print(f"Triggering ComfyUI for prompt: {prompt_text}")
    # ComfyUI JSON Workflow for SDXL Lightning
    workflow = {
        "3": {
            "inputs": {
                "seed": random.randint(1, 100000000),
                "steps": 6,
                "cfg": 2.0,
                "sampler_name": "dpmpp_2m",
                "scheduler": "sgm_uniform",
                "denoise": 1,
                "model": [ "4", 0 ],
                "positive": [ "6", 0 ],
                "negative": [ "7", 0 ],
                "latent_image": [ "5", 0 ]
            },
            "class_type": "KSampler"
        },
        "4": {
            "inputs": {
                "ckpt_name": "juggernautXL_v9Rdphoto2Lightning.safetensors"
            },
            "class_type": "CheckpointLoaderSimple"
        },
        "5": {
            "inputs": {
                "width": 1024,
                "height": 576,
                "batch_size": 1
            },
            "class_type": "EmptyLatentImage"
        },
        "6": {
            "inputs": {
                "text": prompt_text,
                "clip": [ "4", 1 ]
            },
            "class_type": "CLIPTextEncode"
        },
        "7": {
            "inputs": {
                "text": "text, watermark, ugly, low quality, bad anatomy, deformed",
                "clip": [ "4", 1 ]
            },
            "class_type": "CLIPTextEncode"
        },
        "8": {
            "inputs": {
                "samples": [ "3", 0 ],
                "vae": [ "4", 2 ]
            },
            "class_type": "VAEDecode"
        },
        "9": {
            "inputs": {
                "filename_prefix": "SaaS_Studio",
                "images": [ "8", 0 ]
            },
            "class_type": "SaveImage"
        }
    }
    
    # 1. Send to ComfyUI
    req = urllib.request.Request("http://127.0.0.1:8188/prompt", data=json.dumps({"prompt": workflow}).encode('utf-8'))
    try:
        response = urllib.request.urlopen(req)
        result = json.loads(response.read())
        prompt_id = result.get('prompt_id')
    except Exception as e:
        print(f"Error talking to ComfyUI: {e}")
        return None
        
    # 2. Wait for completion (Simple Polling)
    while True:
        try:
            history_res = urllib.request.urlopen(f"http://127.0.0.1:8188/history/{prompt_id}")
            history = json.loads(history_res.read())
            if prompt_id in history:
                # Execution finished
                outputs = history[prompt_id].get("outputs", {})
                for node_id, node_output in outputs.items():
                    if 'images' in node_output:
                        filename = node_output['images'][0]['filename']
                        # Return the URL to view the image
                        return f"http://127.0.0.1:8188/view?filename={filename}&type=output"
            time.sleep(2)
        except Exception as e:
            print(f"Polling error: {e}")
            time.sleep(2)
            
    return None
