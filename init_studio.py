import os

def create_structure():
    base_dir = "local_ai_studio"
    
    directories = [
        "",
        "config",
        "agents",
        "generators",
        "generators/workflows",
        "core",
        "output",
        "ui",
        "ui/tabs"
    ]
    
    files = [
        ".env",
        "requirements.txt",
        "main.py",
        "app.py",
        "config/__init__.py",
        "config/settings.py",
        "config/agent_prompts.yaml",
        "agents/__init__.py",
        "agents/screenwriter.py",
        "agents/director.py",
        "agents/prompt_engineer.py",
        "agents/vision_qc.py",
        "generators/__init__.py",
        "generators/comfy_client.py",
        "generators/workflows/text_to_image.json",
        "core/__init__.py",
        "core/orchestrator.py",
        "core/file_manager.py",
        "core/models.py",
        "ui/__init__.py",
        "ui/styles.css",
        "ui/components.py",
        "ui/tabs/tab_script.py",
        "ui/tabs/tab_studio.py"
    ]
    
    for d in directories:
        os.makedirs(os.path.join(base_dir, d), exist_ok=True)
        
    for f in files:
        filepath = os.path.join(base_dir, f)
        if not os.path.exists(filepath):
            with open(filepath, 'w') as file:
                pass # Create empty file

    print(f"Successfully created project structure in '{base_dir}'")

if __name__ == "__main__":
    create_structure()
