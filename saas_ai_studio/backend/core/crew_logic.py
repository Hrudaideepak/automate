from crewai import Crew, Task
from agents.screenwriter import get_screenwriter_agent
from agents.director import get_director_agent

def process_movie_idea(idea: str):
    # 1. Initialize Agents
    screenwriter = get_screenwriter_agent()
    director = get_director_agent()
    
    # 2. Define Tasks
    writing_task = Task(
        description=f"Take this movie idea/script and write a structured breakdown of scenes. Idea: '{idea}'. Ensure it is captivating and logically ordered.",
        expected_output="A list of Scenes with descriptions and character actions.",
        agent=screenwriter
    )
    
    directing_task = Task(
        description="Take the scene breakdown from the screenwriter and convert it into a detailed Shot List (e.g., Scene 1, Shot 1: Close up of...). Ensure visual continuity.",
        expected_output="A JSON-like structured list of Shots mapped to their corresponding Scenes.",
        agent=director
    )
    
    # 3. Create the Crew and execute
    movie_crew = Crew(
        agents=[screenwriter, director],
        tasks=[writing_task, directing_task],
        verbose=True
    )
    
    # Fire the CrewAI process
    result = movie_crew.kickoff()
    return result
