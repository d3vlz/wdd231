/**
 * Course management functionality
 * Handles course display, filtering, and credit calculation
 */

// Course data array - modify the 'completed' property to true for courses you have completed
const courses = [
    {
        subject: 'CSE',
        number: 110,
        title: 'Introduction to Programming',
        credits: 2,
        certificate: 'Web and Computer Programming',
        description: 'This course will introduce students to programming. It will introduce the building blocks of programming languages (variables, decisions, calculations, loops, array, and input/output) and use them to solve problems.',
        technology: [
            'Python'
        ],
        completed: true // Set to true if you have completed this course
    },
    {
        subject: 'WDD',
        number: 130,
        title: 'Web Fundamentals',
        credits: 2,
        certificate: 'Web and Computer Programming',
        description: 'This course introduces students to the World Wide Web and to careers in web site design and development. The course is hands on with students actually participating in simple web designs and programming. It is anticipated that students who complete this course will understand the fields of web design and development and will have a good idea if they want to pursue this degree as a major.',
        technology: [
            'HTML',
            'CSS'
        ],
        completed: true // Set to true if you have completed this course
    },
    {
        subject: 'CSE',
        number: 111,
        title: 'Programming with Functions',
        credits: 2,
        certificate: 'Web and Computer Programming',
        description: 'CSE 111 students become more organized, efficient, and powerful computer programmers by learning to research and call functions written by others; to write, call , debug, and test their own functions; and to handle errors within functions. CSE 111 students write programs with functions to solve problems in many disciplines, including business, physical science, human performance, and humanities.',
        technology: [
            'Python'
        ],
        completed: false // Set to true if you have completed this course
    },
    {
        subject: 'CSE',
        number: 210,
        title: 'Programming with Classes',
        credits: 2,
        certificate: 'Web and Computer Programming',
        description: 'This course will introduce the notion of classes and objects. It will present encapsulation at a conceptual level. It will also work with inheritance and polymorphism.',
        technology: [
            'C#'
        ],
        completed: false // Set to true if you have completed this course
    },
    {
        subject: 'WDD',
        number: 131,
        title: 'Dynamic Web Fundamentals',
        credits: 2,
        certificate: 'Web and Computer Programming',
        description: 'This course builds on prior experience in Web Fundamentals and programming. Students will learn to create dynamic websites that use JavaScript to respond to events, update content, and create responsive user experiences.',
        technology: [
            'HTML',
            'CSS',
            'JavaScript'
        ],
        completed: false // Set to true if you have completed this course
    },
    {
        subject: 'WDD',
        number: 231,
        title: 'Frontend Web Development I',
        credits: 2,
        certificate: 'Web and Computer Programming',
        description: 'This course builds on prior experience with Dynamic Web Fundamentals and programming. Students will focus on user experience, accessibility, compliance, performance optimization, and basic API usage.',
        technology: [
            'HTML',
            'CSS',
            'JavaScript'
        ],
        completed: false // Set to true if you have completed this course
    }
];

document.addEventListener('DOMContentLoaded', function() {
    
    // DOM elements
    const coursesContainer = document.getElementById('courses-container');
    const totalCreditsElement = document.getElementById('total-credits');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Current filter state
    let currentFilter = 'all';
    
    /**
     * Create HTML for a single course card
     * @param {Object} course - Course object
     * @returns {string} HTML string for course card
     */
    function createCourseCard(course) {
        const completedClass = course.completed ? 'completed' : '';
        const courseCode = `${course.subject} ${course.number}`;
        
        // Create technology tags
        const techTags = course.technology.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');
        
        return `
            <div class="course-card ${completedClass}" data-subject="${course.subject}">
                <div class="course-header">
                    <h3 class="course-title">${courseCode}</h3>
                    <span class="course-credits">${course.credits} credits</span>
                </div>
                <h4 class="course-subtitle">${course.title}</h4>
                <p class="course-description">${course.description}</p>
                <div class="course-tech">
                    ${techTags}
                </div>
            </div>
        `;
    }
    
    /**
     * Filter courses based on subject
     * @param {string} filter - Filter type ('all', 'CSE', 'WDD')
     * @returns {Array} Filtered course array
     */
    function filterCourses(filter) {
        if (filter === 'all') {
            return courses;
        }
        return courses.filter(course => course.subject === filter);
    }
    
    /**
     * Calculate total credits for given courses
     * @param {Array} courseArray - Array of course objects
     * @returns {number} Total credits
     */
    function calculateTotalCredits(courseArray) {
        return courseArray.reduce((total, course) => total + course.credits, 0);
    }
    
    /**
     * Display courses in the container
     * @param {Array} coursesToDisplay - Array of courses to display
     */
    function displayCourses(coursesToDisplay) {
        if (!coursesContainer) {
            console.error('Courses container not found');
            return;
        }
        
        // Clear existing courses
        coursesContainer.innerHTML = '';
        
        // Create and append course cards
        coursesToDisplay.forEach(course => {
            const courseCard = createCourseCard(course);
            coursesContainer.innerHTML += courseCard;
        });
        
        // Update total credits
        const totalCredits = calculateTotalCredits(coursesToDisplay);
        if (totalCreditsElement) {
            totalCreditsElement.textContent = totalCredits;
        }
        
        // Add animation to new cards
        const cards = coursesContainer.querySelectorAll('.course-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50); // Stagger animation
        });
    }
    
    /**
     * Handle filter button clicks
     * @param {string} filter - Filter type
     */
    function handleFilterClick(filter) {
        currentFilter = filter;
        
        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            }
        });
        
        // Filter and display courses
        const filteredCourses = filterCourses(filter);
        displayCourses(filteredCourses);
    }
    
    /**
     * Initialize the courses section
     */
    function init() {
        // Add event listeners to filter buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.dataset.filter;
                handleFilterClick(filter);
            });
            
            // Add keyboard support
            button.addEventListener('keydown', function(event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    const filter = this.dataset.filter;
                    handleFilterClick(filter);
                }
            });
        });
        
        // Display all courses initially
        displayCourses(courses);
        
        // Log course statistics for debugging
        console.log('Course Statistics:');
        console.log(`Total courses: ${courses.length}`);
        console.log(`Total credits: ${calculateTotalCredits(courses)}`);
        console.log(`Completed courses: ${courses.filter(c => c.completed).length}`);
        console.log(`CSE courses: ${courses.filter(c => c.subject === 'CSE').length}`);
        console.log(`WDD courses: ${courses.filter(c => c.subject === 'WDD').length}`);
    }
    
    /**
     * Get course statistics (utility function)
     * @returns {Object} Course statistics
     */
    function getCourseStats() {
        return {
            total: courses.length,
            totalCredits: calculateTotalCredits(courses),
            completed: courses.filter(c => c.completed).length,
            completedCredits: calculateTotalCredits(courses.filter(c => c.completed)),
            cse: courses.filter(c => c.subject === 'CSE').length,
            wdd: courses.filter(c => c.subject === 'WDD').length,
            cseCredits: calculateTotalCredits(courses.filter(c => c.subject === 'CSE')),
            wddCredits: calculateTotalCredits(courses.filter(c => c.subject === 'WDD'))
        };
    }
    
    // Initialize the application
    init();
    
    // Export functions for potential external use
    window.courseManager = {
        displayCourses,
        filterCourses,
        handleFilterClick,
        getCourseStats,
        courses
    };
});