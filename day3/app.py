from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

MEMORY_FILE = "memory.json"

# 🔹 Load memory from file
def load_memory():
    if os.path.exists(MEMORY_FILE):
        with open(MEMORY_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return [
        {
            "role": "system",
            "content": "You are a helpful AI assistant who remembers past conversations."
        }
    ]

# 🔹 Save memory to file
def save_memory(memory):
    with open(MEMORY_FILE, "w", encoding="utf-8") as f:
        json.dump(memory, f, ensure_ascii=False, indent=2)

conversation = load_memory()

@app.route("/ask", methods=["POST"])
def ask():
    data = request.get_json()
    user_text = data.get("message", "")

    # 1️⃣ save user message
    conversation.append({
        "role": "user",
        "content": user_text
    })

    # 2️⃣ fake AI reply
    reply = f"Mujhe yaad hai tumne bola: {user_text}"

    # 3️⃣ save AI reply
    conversation.append({
        "role": "assistant",
        "content": reply
    })

    # 4️⃣ save to file
    save_memory(conversation)

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(port=5000, debug=True)
