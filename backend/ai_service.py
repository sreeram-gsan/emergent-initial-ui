import os
from emergentintegrations.llm.chat import LlmChat, UserMessage
from typing import List, Dict
from models import ChatMessage

class BriliaAIService:
    def __init__(self):
        self.api_key = os.environ.get('EMERGENT_LLM_KEY')
        if not self.api_key:
            raise Exception("EMERGENT_LLM_KEY not found in environment")
    
    async def generate_response(
        self,
        course_materials: List[Dict],
        chat_history: List[ChatMessage],
        current_question: str,
        student_name: str = "Student"
    ) -> str:
        """Generate AI response using GPT-4o"""
        
        # Build context from course materials
        materials_context = "\n\n".join([
            f"Material: {mat['title']}\nContent: {mat['content'][:2000]}..."
            for mat in course_materials
        ])
        
        # Build conversation history
        history_context = "\n".join([
            f"{msg.role.upper()}: {msg.content}"
            for msg in chat_history[-10:]  # Last 10 messages for context
        ])
        
        # Create system message
        system_message = f"""You are Brilia, an intelligent AI teaching assistant for university courses.

Your mission:
- Explain concepts clearly and adapt to the student's learning style
- Use multiple explanations if the student doesn't understand
- Provide practical examples and analogies
- Be encouraging and supportive
- Reference the course materials when appropriate
- Remember previous conversations to personalize responses

Course Materials:
{materials_context}

Previous Conversation:
{history_context}

Student Name: {student_name}

Respond to the student's question with clear, adaptive teaching. If they seem confused, try a different explanation approach."""
        
        # Create chat session
        chat = LlmChat(
            api_key=self.api_key,
            session_id=f"brilia-{os.urandom(8).hex()}",
            system_message=system_message
        ).with_model("openai", "gpt-4o")
        
        # Create user message
        user_msg = UserMessage(text=current_question)
        
        # Get response
        response = await chat.send_message(user_msg)
        
        return response
    
    def extract_concept(self, question: str) -> str:
        """Extract main concept from question for analytics"""
        # Simple keyword extraction (can be improved with NLP)
        question_lower = question.lower()
        
        concepts = {
            "variable": "Variables and Data Types",
            "loop": "Loops and Iteration",
            "function": "Functions and Methods",
            "class": "Object-Oriented Programming",
            "pointer": "Pointers and Memory Management",
            "recursion": "Recursion",
            "array": "Arrays and Data Structures",
            "algorithm": "Algorithms",
            "inheritance": "Inheritance and Polymorphism",
            "exception": "Exception Handling"
        }
        
        for keyword, concept in concepts.items():
            if keyword in question_lower:
                return concept
        
        return "General Programming Concepts"