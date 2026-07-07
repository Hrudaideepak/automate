from crewai import Agent
import os

os.environ["OLLAMA_API_BASE"] = "http://127.0.0.1:11434"

def get_screenwriter_agent():
    return Agent(
        role="Lead Screenwriter",
        goal="Break down a movie concept into a structured scene-by-scene script.",
        backstory="You are an Oscar-winning screenwriter who specializes in high-concept, highly visual storytelling. You excel at taking short ideas and expanding them into rich, cohesive narratives divided strictly into numbered scenes.",
        llm="ollama/llama3",
        allow_delegation=False,
        verbose=True
    )
