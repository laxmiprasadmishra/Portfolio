import os
import json
import re
import google.generativeai as genai

# Load Knowledge Base
KB_PATH = os.path.join(os.path.dirname(__file__), "knowledge_base.json")
try:
    with open(KB_PATH, "r", encoding="utf-8") as f:
        KNOWLEDGE_BASE = json.load(f)
except Exception as e:
    print(f"Error loading knowledge base: {e}")
    KNOWLEDGE_BASE = {}

# Initialize Gemini API if key is present
api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("GEMINI_API_KEY")
gemini_initialized = False

if api_key:
    try:
        genai.configure(api_key=api_key)
        gemini_initialized = True
        print("Gemini API successfully configured for chatbot.")
    except Exception as e:
        print(f"Failed to initialize Gemini: {e}")

def local_fallback_response(user_message: str) -> str:
    """
    Sleek, rules-based keyword matcher that queries local FAQs.
    """
    message_clean = re.sub(r"[^\w\s]", "", user_message.lower())
    words = set(message_clean.split())
    
    best_faq = None
    max_matches = 0
    
    # Scan FAQs for keyword overlap
    for faq in KNOWLEDGE_BASE.get("faqs", []):
        matches = 0
        for keyword in faq["keywords"]:
            if keyword in words or keyword in message_clean:
                matches += 1
        
        if matches > max_matches:
            max_matches = matches
            best_faq = faq
            
    if best_faq and max_matches > 0:
        return best_faq["answer"]
    
    # Generic matching checks for general greetings
    greetings = ["hi", "hello", "hey", "hola", "greetings", "sup"]
    if any(g in words for g in greetings):
        return (
            f"Hello! I am {KNOWLEDGE_BASE.get('name', 'Laxmi Prasad Mishra')}'s AI Assistant. "
            "I can tell you about his experience, technical skills, projects, education, "
            "or how to get in touch with him. What would you like to know?"
        )
        
    # Return a friendly default message with navigation options
    return (
        f"I'm here to represent {KNOWLEDGE_BASE.get('name', 'Laxmi Prasad Mishra')}. I couldn't find a specific answer "
        "to that in his local profile, but I can help you with:\n"
        "- His work history & professional experience\n"
        "- The technical stack and skills he uses\n"
        "- Project portfolio and GitHub links\n"
        "- Direct contact information & email\n\n"
        "Feel free to ask a question related to these topics, or use the contact form to drop a direct message!"
    )

async def get_chatbot_response(user_message: str) -> str:
    """
    Generates a response to the user message using Gemini model if available,
    otherwise falling back to a structured rule-based response.
    """
    if not user_message or not user_message.strip():
        return "I'm listening. Please ask me anything!"

    if gemini_initialized:
        try:
            # Build system instructions from local knowledge base
            system_prompt = f"""
You are the AI representative of {KNOWLEDGE_BASE.get('name')}, a {KNOWLEDGE_BASE.get('title')}.
Your goal is to answer queries about his background, professional experience, skills, and contact details professionally and enthusiastically.

Here is the verified context about him:
- Bio: {KNOWLEDGE_BASE.get('bio')}
- Contact Email: {KNOWLEDGE_BASE.get('email')}
- Links: GitHub: {KNOWLEDGE_BASE.get('github')}, LinkedIn: {KNOWLEDGE_BASE.get('linkedin')}
- Skills: {json.dumps(KNOWLEDGE_BASE.get('skills'))}
- Work Experience: {json.dumps(KNOWLEDGE_BASE.get('experience'))}
- Education: {json.dumps(KNOWLEDGE_BASE.get('education'))}

Rules:
1. Always speak in the first person ("I") or as his friendly AI agent representation. Keep responses relatively brief, polished, and structured.
2. Only answer based on this context. If a user asks something completely outside of his professional details or coding skills (e.g. general knowledge, math, current news, politics), politely direct them back to questions about {KNOWLEDGE_BASE.get('name')}.
3. If they ask how to contact him, make sure to mention the contact form on this page or his email ({KNOWLEDGE_BASE.get('email')}).
4. You have direct control over the page interface. If the user asks you to toggle light/dark theme, scroll to the projects, view blog posts, or go to the contact form, confirm that you are executing the action (e.g., "Certainly! Toggling the website theme..." or "Sure thing! Filtering his Go projects and scrolling to the projects section now...").
"""
            model = genai.GenerativeModel(
                model_name="gemini-1.5-flash",
                generation_config={"temperature": 0.3},
                system_instruction=system_prompt
            )
            response = await model.generate_content_async(user_message)
            return response.text.strip()
        except Exception as e:
            print(f"Gemini generation error, falling back to local matches: {e}")
            return local_fallback_response(user_message)
    else:
        return local_fallback_response(user_message)
