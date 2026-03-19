Iron Guide Bunny
A friendly interactive web app to learn about iron intake, menstrual health, and iron-rich foods. Users can chat with a virtual bunny assistant to understand how to combine foods to boost iron intake.

Features
1) Chat with Iron Guide Bunny (Already Implemented)
Conversational assistant powered by OpenAI API.
Helps users with:
 -Menstrual health phases
 -Iron deficiency symptoms
 -Iron-rich foods and absorption tips
Provides friendly and concise responses from the bunny character.
2) Play & Learn Game (To be Implemented)
Educational and interactive gane where users combine different foods to learn how to boost iron intake.

Tech Stack
Frontend: HTML, CSS, JS
Backend: Node.js, Express
AI: OpenAI GPT (via openai npm package)

Project Structure
Iron-guide/
	→ backend/
		→node_modules
		→.env.example (placeholder for API key)
		→package.json
		→package-lock.json
		→server.js (server handling AI requests)
	→ src/
		→ chat.js (frontend chat logic)
	→ .gitignore
	→ bunny_closed.PNG (bunny image for UI)
    → bunny_closed.PNG (bunny image for UI)
	→ chat.html (chat frontend)
	→ index.html ( home page)
	→ game.html (yet to implement)
	→ style.css

Future Improvements
Full Play & Learn game logic
Mobile-responsive design