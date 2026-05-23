// Course data
const courses = [
    {
        title: 'HTML & CSS Fundamentals',
        description: 'Learn the building blocks of web development. Master semantic HTML and modern CSS for beautiful layouts.',
        image: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-plain.svg',
        difficulty: 'beginner',
        duration: '6-8 hours',
        students: '12,450'
    },
    {
        title: 'JavaScript Mastery',
        description: 'From basics to advanced. Learn ES6+, async/await, promises, and functional programming concepts.',
        image: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg',
        difficulty: 'intermediate',
        duration: '12-16 hours',
        students: '9,830'
    },
    {
        title: 'React for Beginners',
        description: 'Build interactive UIs with React. Components, hooks, state management, and real-world applications.',
        image: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg',
        difficulty: 'intermediate',
        duration: '10-12 hours',
        students: '8,620'
    },
    {
        title: 'Python Programming',
        description: 'Complete Python guide for data science, automation, and web development. OOP, libraries, and best practices.',
        image: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg',
        difficulty: 'beginner',
        duration: '14-18 hours',
        students: '15,200'
    },
    {
        title: 'Java Development',
        description: 'Object-oriented programming with Java. Classes, inheritance, exception handling, and enterprise patterns.',
        image: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg',
        difficulty: 'intermediate',
        duration: '16-20 hours',
        students: '7,450'
    },
    {
        title: 'Advanced Web Development',
        description: 'Responsive design, performance optimization, SEO, accessibility, and modern frameworks integration.',
        image: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg',
        difficulty: 'advanced',
        duration: '18-24 hours',
        students: '5,120'
    }
];

// Render courses
function renderCourses(coursesToRender = courses) {
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = coursesToRender.map(course => `
        <div class="course-card">
            <img class="course-image" src="${course.image}" alt="${course.title} logo">
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-meta">
                <span>${course.duration}</span>
                <span class="difficulty ${course.difficulty}">${course.difficulty.charAt(0).toUpperCase() + course.difficulty.slice(1)}</span>
            </div>
        </div>
    `).join('');
}

// Filter courses
function filterCourses() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const filtered = courses.filter(course =>
        course.title.toLowerCase().includes(searchInput) ||
        course.description.toLowerCase().includes(searchInput)
    );
    renderCourses(filtered);
}

// Copy snippet to clipboard
function copySnippet(button) {
    const code = button.parentElement.nextElementSibling.textContent;
    navigator.clipboard.writeText(code).then(() => {
        const originalText = button.textContent;
        button.textContent = '✓ Copied!';
        setTimeout(() => {
            button.textContent = originalText;
        }, 2000);
    });
}

// Dark mode toggle
const themeToggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Load saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '☀️';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '🌙';
    }
});

// Initialize
renderCourses();

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Search on Enter key
document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        filterCourses();
    }
});

// Dadzie Tech AI Chatbot - Prefer local Ollama inference, with Hugging Face fallback
const USE_OLLAMA = true;
const OLLAMA_API_URL = 'http://127.0.0.1:11434/completions';
const OLLAMA_MODEL = 'llama2'; // Change to your installed local Ollama model
// Get free API key from: https://huggingface.co/settings/tokens
const HF_API_KEY = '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'; // Replace with your free HuggingFace API key
// Using open-source GPT-2 for fallback inference
const HF_API_URL = 'https://api-inference.huggingface.co/models/gpt2';
const USE_LOCAL_CHAT_FALLBACK = true;

function toggleChatWindow() {
    const chatWindow = document.getElementById('chatWindow');
    chatWindow.classList.toggle('active');
    if (chatWindow.classList.contains('active')) {
        document.getElementById('chatInput').focus();
        // Show welcome message if first time
        if (document.getElementById('chatMessages').children.length === 0) {
            addBotMessage('Hi! 👋 I\'m Dadzie Tech AI,  Ask me anything about programming, web development, coding concepts, or our courses!');
        }
    }
}

function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addUserMessage(message);
    chatInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Check if API key is set
    if (HF_API_KEY === 'YOUR_HUGGINGFACE_API_KEY_HERE') {
        removeTypingIndicator();
        const fallback = USE_LOCAL_CHAT_FALLBACK ? getLocalFallbackResponse(message) : null;
        addBotMessage(fallback || '⚠️ Please set your Hugging Face API key first!\n\n1. Get a free API key from: https://huggingface.co/settings/tokens\n2. Edit the code and replace "YOUR_HUGGINGFACE_API_KEY_HERE" with your key\n3. Then I\'ll be able to answer your questions using AI!');
        return;
    }
    
    // Get bot response from AI
    getDadzieTechResponse(message);
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function addUserMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `<div class="message-content">${escapeHtml(message)}</div>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addBotMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.innerHTML = `<div class="message-content">${escapeHtml(message)}</div>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `<div class="typing-indicator"><span></span><span></span><span></span></div>`;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function getDadzieTechResponse(userMessage) {
    // Build conversation history
    const messages = Array.from(document.querySelectorAll('.message-content')).map(el => el.textContent);
    const conversationHistory = messages.slice(-4).join(' | '); // Last 4 messages for context
    
    removeTypingIndicator();
    showTypingIndicator();
    
    const requestUrl = USE_OLLAMA ? OLLAMA_API_URL : HF_API_URL;
    const requestBody = USE_OLLAMA
        ? JSON.stringify({
            model: OLLAMA_MODEL,
            prompt: `You are Dadzie Tech AI, a friendly coding assistant.\n\nUser: ${userMessage}\nAssistant:`,
            max_tokens: 150,
            temperature: 0.7,
            stop: ['\nUser:', '\nAssistant:']
        })
        : JSON.stringify({
            inputs: userMessage,
            parameters: {
                max_new_tokens: 120,
                temperature: 0.7,
                top_p: 0.9,
                return_full_text: false
            }
        });

    const headers = {
        'Content-Type': 'application/json'
    };

    if (!USE_OLLAMA) {
        headers.Authorization = `Bearer ${HF_API_KEY}`;
    }

    fetch(requestUrl, {
        headers,
        method: 'POST',
        body: requestBody
    })
    .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
    })
    .then(data => {
        removeTypingIndicator();
        if (data.error) {
            console.log('API Error:', data.error);
            if (USE_LOCAL_CHAT_FALLBACK) {
                addBotMessage(getLocalFallbackResponse(userMessage));
            } else {
                addBotMessage('Model is loading... Please try again in a moment. This happens when the model is first accessed.');
            }
        } else {
            const text = USE_OLLAMA
                ? data?.choices?.[0]?.text
                : Array.isArray(data) && data[0]?.generated_text
                    ? data[0].generated_text
                    : data.generated_text;

            if (text) {
                addBotMessage(text.trim());
            } else if (USE_LOCAL_CHAT_FALLBACK) {
                addBotMessage(getLocalFallbackResponse(userMessage));
            } else {
                addBotMessage('I received a response but had trouble processing it. Please try again.');
            }
        }
    })
    .catch(error => {
        removeTypingIndicator();
        console.error('Full error:', error);
        if (USE_LOCAL_CHAT_FALLBACK) {
            addBotMessage(getLocalFallbackResponse(userMessage, true));
        } else {
            addBotMessage('Having trouble connecting to the AI service. This may be because:\n\n1. Your local Ollama server is not running\n2. The model is not installed or available\n3. Network issue\n\nPlease check Ollama and try again.');
        }
    });
}

function getLocalFallbackResponse(userMessage, isError = false) {
    const text = userMessage.toLowerCase();
    if (text.includes('javascript')) {
        return isError
            ? 'I could not reach the AI service, but here is a quick JavaScript tip: use `const` and `let` instead of `var` for clearer scope.'
            : 'JavaScript is the language that makes web pages interactive. Ask me for examples like functions, arrays, or DOM manipulation.';
    }
    if (text.includes('html') || text.includes('css')) {
        return isError
            ? 'I could not reach the AI service, but here is a quick HTML/CSS tip: use semantic tags like `<header>`, `<main>`, and `<footer>` for better structure.'
            : 'HTML forms the structure of a web page, while CSS controls how it looks. You can ask me for layout, colors, or responsive design guidance.';
    }
    if (text.includes('python')) {
        return isError
            ? 'I could not reach the AI service, but here is a quick Python tip: use list comprehensions for clean loops and avoid global variables.'
            : 'Python is great for automation, data, and web apps. Ask me about variables, functions, loops, or libraries like pandas.';
    }
    if (text.includes('react')) {
        return isError
            ? 'I could not reach the AI service, but a React tip is to keep components small and use hooks like `useState` for state management.'
            : 'React lets you build UI with reusable components and hooks. Ask me about components, props, state, or effects.';
    }
    return isError
        ? 'I could not reach the AI service, but I can still help with coding tips. Try asking about HTML, CSS, JavaScript, Python, or React.'
        : 'I could not connect to the AI service right now, but I can still offer basic coding help. Ask me about programming topics, and I will do my best to help.';
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
