// Course Data
const courses = [
    {
        id: 1,
        name: "Introduction to Programming",
        category: "stem",
        description: "Learn the basics of programming with Python",
        duration: "6 weeks",
        level: "Beginner",
        icon: "💻"
    },
    {
        id: 2,
        name: "Digital Literacy",
        category: "skills",
        description: "Master essential digital skills for the workplace",
        duration: "4 weeks",
        level: "Beginner",
        icon: "📱"
    },
    {
        id: 3,
        name: "English Language Mastery",
        category: "languages",
        description: "Improve your English communication skills",
        duration: "8 weeks",
        level: "All Levels",
        icon: "🌍"
    },
    {
        id: 4,
        name: "Data Science Fundamentals",
        category: "stem",
        description: "Understand data analysis and visualization",
        duration: "10 weeks",
        level: "Intermediate",
        icon: "📊"
    },
    {
        id: 5,
        name: "Spanish Basics",
        category: "languages",
        description: "Start your Spanish learning journey",
        duration: "6 weeks",
        level: "Beginner",
        icon: "🇪🇸"
    },
    {
        id: 6,
        name: "Business Communication",
        category: "skills",
        description: "Develop professional communication skills",
        duration: "5 weeks",
        level: "Intermediate",
        icon: "💼"
    },
    {
        id: 7,
        name: "Web Development",
        category: "stem",
        description: "Build modern websites with HTML, CSS, and JavaScript",
        duration: "12 weeks",
        level: "Beginner",
        icon: "🌐"
    },
    {
        id: 8,
        name: "Entrepreneurship Basics",
        category: "skills",
        description: "Learn how to start and grow your own business",
        duration: "8 weeks",
        level: "All Levels",
        icon: "🚀"
    }
];

// Quiz Questions
const quizQuestions = [
    {
        question: "What does SDG 4 stand for?",
        options: [
            "Sustainable Development Goal 4: Quality Education",
            "Strategic Development Goal 4: Quality Education",
            "Sustainable Development Group 4: Quick Education",
            "Strategic Development Growth 4: Quality Education"
        ],
        correct: 0,
        explanation: "SDG 4 is part of the UN's Sustainable Development Goals and focuses on ensuring inclusive and equitable quality education."
    },
    {
        question: "How many children are currently out of school worldwide?",
        options: [
            "50 million",
            "100 million",
            "258 million",
            "500 million"
        ],
        correct: 2,
        explanation: "Over 258 million children worldwide are denied education, making access to quality education a critical global challenge."
    },
    {
        question: "What is the primary barrier to education in rural areas?",
        options: [
            "Lack of interest",
            "Poor infrastructure and internet connectivity",
            "No qualified teachers",
            "High cost of books"
        ],
        correct: 1,
        explanation: "Limited internet connectivity and poor infrastructure are major barriers preventing rural students from accessing online educational resources."
    },
    {
        question: "Which feature helps students in areas with no internet?",
        options: [
            "Live streaming",
            "Real-time chat",
            "Offline download access",
            "Cloud synchronization"
        ],
        correct: 2,
        explanation: "Offline access allows students to download courses and learn without internet connection, crucial for connectivity-challenged areas."
    },
    {
        question: "What percentage of the global population lacks broadband access?",
        options: [
            "25%",
            "Over 50%",
            "75%",
            "90%"
        ],
        correct: 1,
        explanation: "Approximately 4 billion people worldwide don't have reliable broadband access, highlighting the digital divide."
    }
];

let currentQuizIndex = 0;
let quizScore = 0;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadCourses('all');
    loadQuiz();
    animateMetrics();
});

// Load Courses
function loadCourses(category) {
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';

    let filteredCourses = category === 'all' ? courses : courses.filter(c => c.category === category);

    filteredCourses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <div class="course-header">${course.icon}</div>
            <div class="course-content">
                <div class="course-name">${course.name}</div>
                <div class="course-description">${course.description}</div>
                <div class="course-meta">
                    <span>⏱️ ${course.duration}</span>
                    <span>📈 ${course.level}</span>
                </div>
            </div>
        `;
        courseCard.addEventListener('click', () => enrollCourse(course.name));
        coursesGrid.appendChild(courseCard);
    });
}

// Filter Courses
function filterCourses(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    loadCourses(category);
}

// Enroll Course
function enrollCourse(courseName) {
    alert(`🎉 Great! You've enrolled in "${courseName}"\n\nCheck your email for course details and start learning today!`);
}

// Load Quiz
function loadQuiz() {
    displayQuizQuestion();
}

// Display Quiz Question
function displayQuizQuestion() {
    const quizContainer = document.getElementById('quizContainer');
    
    if (currentQuizIndex >= quizQuestions.length) {
        showQuizComplete();
        return;
    }

    const question = quizQuestions[currentQuizIndex];
    let optionsHTML = '';

    question.options.forEach((option, index) => {
        optionsHTML += `
            <label class="quiz-option">
                <input type="radio" name="answer" value="${index}" required>
                ${option}
            </label>
        `;
    });

    quizContainer.innerHTML = `
        <div class="question-text">Question ${currentQuizIndex + 1} of ${quizQuestions.length}</div>
        <div class="question-text" style="font-size: 1.1rem; font-weight: normal; margin-bottom: 1.5rem;">
            ${question.question}
        </div>
        <div class="quiz-options">
            ${optionsHTML}
        </div>
        <div class="quiz-buttons">
            <button class="quiz-btn submit-quiz-btn" onclick="checkAnswer()">Check Answer</button>
            <button class="quiz-btn skip-quiz-btn" onclick="skipQuestion()">Skip</button>
        </div>
    `;
}

// Check Answer
function checkAnswer() {
    const selected = document.querySelector('input[name="answer"]:checked');
    
    if (!selected) {
        alert('Please select an answer!');
        return;
    }

    const answer = parseInt(selected.value);
    const question = quizQuestions[currentQuizIndex];
    const isCorrect = answer === question.correct;

    if (isCorrect) {
        quizScore++;
    }

    showResult(isCorrect, question.explanation);
}

// Show Result
function showResult(isCorrect, explanation) {
    const quizContainer = document.getElementById('quizContainer');
    const resultClass = isCorrect ? 'correct' : 'incorrect';
    const resultText = isCorrect ? '✅ Correct!' : '❌ Incorrect';

    quizContainer.innerHTML += `
        <div class="quiz-result ${resultClass}">
            <strong>${resultText}</strong>
            <p style="margin-top: 0.5rem;">${explanation}</p>
        </div>
    `;

    setTimeout(() => {
        currentQuizIndex++;
        displayQuizQuestion();
    }, 3000);
}

// Skip Question
function skipQuestion() {
    currentQuizIndex++;
    displayQuizQuestion();
}

// Show Quiz Complete
function showQuizComplete() {
    const quizContainer = document.getElementById('quizContainer');
    const percentage = Math.round((quizScore / quizQuestions.length) * 100);

    quizContainer.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Quiz Complete! 🎉</h3>
            <p style="font-size: 1.2rem; margin-bottom: 1rem;">Your Score: <strong>${quizScore}/${quizQuestions.length}</strong> (${percentage}%)</p>
            <p style="color: #666; margin-bottom: 1.5rem;">
                ${percentage >= 80 ? '🌟 Excellent! You have a great understanding of SDG 4!' : 
                  percentage >= 60 ? '👍 Good job! Keep learning more about SDG 4!' : 
                  '📚 Keep practicing to improve your knowledge!'}
            </p>
            <button class="submit-btn" onclick="resetQuiz()" style="max-width: 300px;">Retake Quiz</button>
        </div>
    `;
}

// Reset Quiz
function resetQuiz() {
    currentQuizIndex = 0;
    quizScore = 0;
    displayQuizQuestion();
}

// Animate Metrics
function animateMetrics() {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = duration / steps;

    // Target values
    const targets = {
        studentCount: 125,
        certificateCount: 45,
        countryCount: 87,
        hourCount: 2.5
    };

    let currentStep = 0;

    function updateMetrics() {
        currentStep++;
        const progress = currentStep / steps;

        Object.keys(targets).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                const value = Math.floor(targets[key] * progress);
                element.textContent = value;
            }
        });

        if (currentStep < steps) {
            setTimeout(updateMetrics, increment);
        }
    }

    // Start animation when section comes into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && currentStep === 0) {
                updateMetrics();
            }
        });
    });

    const impactSection = document.querySelector('.impact-dashboard');
    if (impactSection) {
        observer.observe(impactSection);
    }
}

// Handle Signup Form
function handleSignup(event) {
    event.preventDefault();
    
    const form = event.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const interest = form.querySelector('select').value;

    // Simulate form submission
    const submitBtn = form.querySelector('button');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Creating account...';
    submitBtn.disabled = true;

    setTimeout(() => {
        alert(`✅ Welcome to SDG 4 Initiative, ${name}!\n\nA confirmation email has been sent to ${email}.\nYou can start learning today!\n\nYour interest: ${interest}`);
        
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Smooth Scroll to Section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.style.opacity = '0.7');
            const activeLink = document.querySelector(`.nav-links a[href="#${section.id}"]`);
            if (activeLink) {
                activeLink.style.opacity = '1';
            }
        }
    });
});
