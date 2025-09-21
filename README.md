# QuizMaster - Students & Educators Interactive Tool

A comprehensive, responsive quiz web application built with HTML, CSS, and JavaScript for students and educators to test knowledge across multiple categories.

## 🚀 Features

### Core Functionality
- **User Authentication**: Simple login/signup system with localStorage
- **Multiple Categories**: 
  - Aptitude (Math, Logic, Puzzles) - 40 questions
  - Coding (Algorithms, Data Structures) - 35 questions
  - Communication (English Grammar, Vocabulary) - 30 questions
  - General Knowledge (History, Science, Current Affairs) - 45 questions
- **Smart Quiz Engine**: 
  - 20-40 questions per category
  - No question repeats within same session
  - 30-second timer per question
  - Auto-submit on timeout
  - Progress tracking
- **Instant Feedback**: Shows correct answers and explanations immediately
- **Comprehensive Results**: Detailed performance analysis and review

### Advanced Features
- **Dark/Light Theme**: Toggle between themes with system preference detection
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Leaderboard**: Track top performers across all categories
- **Score Persistence**: Saves user progress and quiz history
- **Performance Analytics**: Detailed breakdown of strengths and weaknesses
- **Print Support**: Print quiz results for records

## 📁 Project Structure

```
IBM_QUIZ/
├── index.html              # Homepage with category selection
├── quiz.html               # Quiz interface
├── results.html            # Results and review page
├── css/
│   └── styles.css          # Complete styling with dark mode
├── js/
│   ├── auth.js             # Authentication system
│   ├── main.js             # Homepage functionality
│   ├── quiz.js             # Quiz engine
│   ├── questions.js        # Question database
│   └── results.js          # Results page logic
├── data/                   # For future data files
└── assets/                 # For images and resources
```

## 🎯 How to Use

### Getting Started
1. Open `index.html` in a web browser
2. Sign up for a new account or log in
3. Select a quiz category from the homepage
4. Complete the quiz with instant feedback
5. Review detailed results and performance analysis

### Quiz Features
- **Timer**: 30 seconds per question with visual warnings
- **Navigation**: Move between questions freely
- **Immediate Feedback**: See correct answers instantly
- **Progress Tracking**: Visual progress bar and question counter
- **Smart Scoring**: Comprehensive performance analysis

### User Management
- **Profiles**: Track individual progress and history
- **Statistics**: View completed quizzes and total scores
- **Leaderboard**: Compete with other users
- **History**: Review past quiz performances

## 🛠️ Technical Details

### Technologies Used
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Storage**: localStorage for user data and progress
- **Fonts**: Google Fonts (Inter)
- **Icons**: Font Awesome 6
- **Responsive**: CSS Grid and Flexbox

### Key Features Implementation
- **No Question Repeats**: Tracks used questions per category
- **Timer System**: JavaScript intervals with visual feedback
- **Theme System**: CSS custom properties with localStorage persistence
- **Responsive Design**: Mobile-first approach with breakpoints
- **Performance Tracking**: Comprehensive analytics and insights

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Mobile Responsive

The application is fully responsive and optimized for:
- **Desktop**: Full-featured experience with all elements
- **Tablet**: Adapted layout with touch-friendly interface
- **Mobile**: Compact design with optimized navigation

## 🎨 Design Features

### Visual Elements
- **Modern UI**: Clean, card-based design with smooth animations
- **Color System**: Consistent theme with CSS custom properties
- **Typography**: Professional Inter font family
- **Icons**: Font Awesome icons for enhanced UX
- **Animations**: Subtle hover effects and transitions

### Accessibility
- **Keyboard Navigation**: Full keyboard support
- **Color Contrast**: WCAG compliant color ratios
- **Screen Readers**: Semantic HTML and ARIA labels
- **Focus Management**: Clear focus indicators

## 📊 Question Database

### Category Breakdown
- **Aptitude**: 40 carefully crafted questions covering mathematical reasoning, logical puzzles, and problem-solving
- **Coding**: 35 questions on algorithms, data structures, programming concepts, and code analysis
- **Communication**: 30 questions testing grammar, vocabulary, sentence formation, and language skills
- **General Knowledge**: 45 questions spanning history, science, current affairs, and world knowledge

### Question Quality
- **Varied Difficulty**: Easy, Medium, and Hard questions in each category
- **Detailed Explanations**: Most questions include explanations for learning
- **Real-world Relevance**: Questions designed for practical application
- **Regular Updates**: Easy to add new questions to the database

## 🔧 Customization

### Adding New Questions
1. Open `js/questions.js`
2. Add questions to the appropriate category array
3. Follow the existing format with ID, question, options, correct answer, and explanation

### Modifying Categories
1. Update the category information in `js/main.js`
2. Add corresponding questions in `js/questions.js`
3. Update category display in `index.html`

### Styling Changes
1. Modify CSS custom properties in `css/styles.css`
2. All colors, spacing, and fonts are centrally managed
3. Dark mode automatically adapts to changes

## 🚀 Future Enhancements

### Planned Features
- **Open Trivia DB Integration**: Fetch additional questions from external API
- **Advanced Analytics**: More detailed performance insights
- **Study Mode**: Practice without time pressure
- **Question Bookmarking**: Save questions for later review
- **Social Features**: Share results and challenge friends
- **Export Results**: Download results as PDF

### Technical Improvements
- **Progressive Web App**: Offline functionality
- **Database Integration**: Replace localStorage with proper database
- **User Roles**: Separate student and educator experiences
- **Content Management**: Admin panel for question management

## 📄 License

This project is created for educational purposes. Feel free to use and modify as needed.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly across devices
5. Submit a pull request

## 📞 Support

For questions or support:
- Review the code comments for implementation details
- Check browser console for any errors
- Ensure JavaScript is enabled in your browser
- Verify localStorage is available and not disabled

---

**QuizMaster** - Empowering learning through interactive quizzes! 🎓