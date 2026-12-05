
const courses = {
    html: {
        name: "HTML",
        icon: "🌐",
        description: "Learn how to structure websites using HTML.",
        lessons: [
            {
                title: "Introduction to HTML",
                body: `
                    <h2>What is HTML?</h2>
                    <p>HTML stands for HyperText Markup Language. It is the standard language used to create and structure web pages.</p>
                    <p>HTML uses elements called tags to tell browsers how content should be displayed.</p>

                    <h2>Basic HTML Structure</h2>
                    <div class="example"><pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;My Website&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Hello World&lt;/h1&gt;
    &lt;p&gt;Welcome to my website.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</pre></div>

                    <h2>Explanation</h2>
                    <ul>
                        <li>DOCTYPE: Declares the HTML document type.</li>
                        <li>html: Contains the entire HTML page.</li>
                        <li>head: Contains page information.</li>
                        <li>title: Sets the browser tab title.</li>
                        <li>body: Contains visible page content.</li>
                    </ul>

                    <div class="exercise">
                        <h3>Practical Exercise</h3>
                        Create an HTML page containing your name, a heading and a paragraph introducing yourself.
                    </div>
                `
            },
            {
                title: "HTML Headings and Paragraphs",
                body: `
                    <h2>HTML Headings</h2>
                    <p>HTML provides six heading levels, from h1 to h6.</p>

                    <div class="example"><pre>&lt;h1&gt;Main Heading&lt;/h1&gt;
&lt;h2&gt;Second Heading&lt;/h2&gt;
&lt;h3&gt;Third Heading&lt;/h3&gt;
&lt;h4&gt;Fourth Heading&lt;/h4&gt;
&lt;h5&gt;Fifth Heading&lt;/h5&gt;
&lt;h6&gt;Sixth Heading&lt;/h6&gt;</pre></div>

                    <h2>Paragraphs</h2>
                    <p>The p tag creates paragraphs.</p>
                    <div class="example"><pre>&lt;p&gt;I am learning programming.&lt;/p&gt;
&lt;p&gt;I want to become a developer.&lt;/p&gt;</pre></div>

                    <h2>Line Break and Horizontal Line</h2>
                    <div class="example"><pre>First line&lt;br&gt;
Second line

&lt;hr&gt;</pre></div>

                    <div class="exercise">
                        Create a webpage with three headings, two paragraphs, a line break and a horizontal line.
                    </div>
                `
            },
            {
                title: "HTML Text Formatting",
                body: `
                    <h2>Formatting Elements</h2>
                    <p>HTML provides elements for emphasizing and formatting text.</p>
                    <div class="example"><pre>&lt;b&gt;Bold Text&lt;/b&gt;

&lt;strong&gt;Important Text&lt;/strong&gt;

&lt;i&gt;Italic Text&lt;/i&gt;

&lt;em&gt;Emphasized Text&lt;/em&gt;

&lt;u&gt;Underlined Text&lt;/u&gt;

&lt;mark&gt;Highlighted Text&lt;/mark&gt;

&lt;del&gt;Deleted Text&lt;/del&gt;

&lt;small&gt;Small Text&lt;/small&gt;

H&lt;sub&gt;2&lt;/sub&gt;O

X&lt;sup&gt;2&lt;/sup&gt;</pre></div>

                    <h2>Comments</h2>
                    <p>Comments are notes in your code that browsers do not display.</p>
                    <div class="example"><pre>&lt;!-- This is a comment --&gt;</pre></div>

                    <div class="exercise">
                        Write a paragraph and use bold, italic, underline and highlighted text.
                    </div>
                `
            },
            {
                title: "HTML Links and Images",
                body: `
                    <h2>HTML Links</h2>
                    <p>The anchor tag creates links to other pages or websites.</p>
                    <div class="example"><pre>&lt;a href="https://example.com"&gt;
Visit Website
&lt;/a&gt;</pre></div>

                    <h2>Open Links in a New Tab</h2>
                    <div class="example"><pre>&lt;a href="https://example.com"
target="_blank"
rel="noopener"&gt;
Open Website
&lt;/a&gt;</pre></div>

                    <h2>HTML Images</h2>
                    <p>The img element displays an image.</p>
                    <div class="example"><pre>&lt;img src="image.jpg"
alt="My Picture"
width="300"&gt;</pre></div>

                    <p>Important attributes:</p>
                    <ul>
                        <li>src: Image location.</li>
                        <li>alt: Alternative text.</li>
                        <li>width: Image width.</li>
                        <li>height: Image height.</li>
                    </ul>

                    <div class="exercise">
                        Create a webpage containing one image and two links.
                    </div>
                `
            },
            {
                title: "HTML Lists",
                body: `
                    <h2>Ordered Lists</h2>
                    <p>Ordered lists display numbered items.</p>
                    <div class="example"><pre>&lt;ol&gt;
    &lt;li&gt;HTML&lt;/li&gt;
    &lt;li&gt;CSS&lt;/li&gt;
    &lt;li&gt;JavaScript&lt;/li&gt;
&lt;/ol&gt;</pre></div>

                    <h2>Unordered Lists</h2>
                    <div class="example"><pre>&lt;ul&gt;
    &lt;li&gt;Python&lt;/li&gt;
    &lt;li&gt;C++&lt;/li&gt;
    &lt;li&gt;SQL&lt;/li&gt;
&lt;/ul&gt;</pre></div>

                    <h2>Description Lists</h2>
                    <div class="example"><pre>&lt;dl&gt;
    &lt;dt&gt;HTML&lt;/dt&gt;
    &lt;dd&gt;Structures web pages.&lt;/dd&gt;
&lt;/dl&gt;</pre></div>

                    <div class="exercise">
                        Create an ordered list of five programming languages and an unordered list of five hobbies.
                    </div>
                `
            },
            {
                title: "HTML Tables",
                body: `
                    <h2>What is an HTML Table?</h2>
                    <p>Tables organize information into rows and columns.</p>

                    <div class="example"><pre>&lt;table border="1"&gt;
    &lt;tr&gt;
        &lt;th&gt;Name&lt;/th&gt;
        &lt;th&gt;Age&lt;/th&gt;
    &lt;/tr&gt;
    &lt;tr&gt;
        &lt;td&gt;Abu&lt;/td&gt;
        &lt;td&gt;19&lt;/td&gt;
    &lt;/tr&gt;
&lt;/table&gt;</pre></div>

                    <h2>Table Elements</h2>
                    <ul>
                        <li>table: Creates a table.</li>
                        <li>tr: Creates a table row.</li>
                        <li>th: Creates a heading cell.</li>
                        <li>td: Creates a data cell.</li>
                        <li>caption: Gives the table a title.</li>
                    </ul>

                    <h2>Colspan and Rowspan</h2>
                    <div class="example"><pre>&lt;td colspan="2"&gt;Combined Columns&lt;/td&gt;

&lt;td rowspan="2"&gt;Combined Rows&lt;/td&gt;</pre></div>

                    <div class="exercise">
                        Create a student table containing registration number, name, course and marks.
                    </div>
                `
            },
            {
                title: "HTML Forms",
                body: `
                    <h2>What are HTML Forms?</h2>
                    <p>Forms collect information from website users.</p>

                    <div class="example"><pre>&lt;form&gt;
    &lt;label&gt;Full Name:&lt;/label&gt;
    &lt;input type="text"&gt;

    &lt;label&gt;Email:&lt;/label&gt;
    &lt;input type="email"&gt;

    &lt;label&gt;Password:&lt;/label&gt;
    &lt;input type="password"&gt;

    &lt;input type="submit" value="Register"&gt;
&lt;/form&gt;</pre></div>

                    <h2>Common Input Types</h2>
                    <ul>
                        <li>text</li>
                        <li>password</li>
                        <li>email</li>
                        <li>number</li>
                        <li>date</li>
                        <li>radio</li>
                        <li>checkbox</li>
                        <li>file</li>
                        <li>submit</li>
                    </ul>

                    <h2>Dropdown Menu</h2>
                    <div class="example"><pre>&lt;select&gt;
    &lt;option&gt;HTML&lt;/option&gt;
    &lt;option&gt;CSS&lt;/option&gt;
    &lt;option&gt;Python&lt;/option&gt;
&lt;/select&gt;</pre></div>

                    <div class="exercise">
                        Build a registration form with name, email, password, gender and course selection.
                    </div>
                `
            },
            {
                title: "Semantic HTML and Media",
                body: `
                    <h2>Semantic HTML</h2>
                    <p>Semantic elements describe the meaning and purpose of webpage content.</p>

                    <div class="example"><pre>&lt;header&gt;Website Header&lt;/header&gt;
&lt;nav&gt;Navigation Links&lt;/nav&gt;
&lt;main&gt;
    &lt;section&gt;
        &lt;h2&gt;About Us&lt;/h2&gt;
        &lt;article&gt;Article Content&lt;/article&gt;
    &lt;/section&gt;
&lt;/main&gt;
&lt;aside&gt;Related Information&lt;/aside&gt;
&lt;footer&gt;Website Footer&lt;/footer&gt;</pre></div>

                    <h2>Audio and Video</h2>
                    <div class="example"><pre>&lt;audio controls&gt;
    &lt;source src="audio.mp3"
    type="audio/mpeg"&gt;
&lt;/audio&gt;

&lt;video controls width="400"&gt;
    &lt;source src="video.mp4"
    type="video/mp4"&gt;
&lt;/video&gt;</pre></div>

                    <div class="exercise">
                        Create a complete webpage using header, nav, main, section, article and footer.
                    </div>
                `
            }
        ]
    },

    css: {
        name: "CSS",
        icon: "🎨",
        description: "Learn how to style and design beautiful websites.",
        lessons: [
            {
                title: "Introduction to CSS",
                body: `
                    <h2>What is CSS?</h2>
                    <p>CSS stands for Cascading Style Sheets. It controls the appearance and layout of HTML elements.</p>

                    <h2>CSS Syntax</h2>
                    <div class="example"><pre>h1 {
    color: blue;
    font-size: 30px;
}</pre></div>

                    <p>Selector: h1</p>
                    <p>Property: color</p>
                    <p>Value: blue</p>

                    <h2>Three Types of CSS</h2>
                    <p><b>Inline CSS:</b> Written directly inside an HTML element.</p>
                    <div class="example"><pre>&lt;h1 style="color:red;"&gt;
Hello
&lt;/h1&gt;</pre></div>

                    <p><b>Internal CSS:</b> Written inside a style element.</p>
                    <div class="example"><pre>&lt;style&gt;
h1 { color: blue; }
&lt;/style&gt;</pre></div>

                    <p><b>External CSS:</b> Written in a separate CSS file.</p>
                    <div class="example"><pre>&lt;link rel="stylesheet"
href="style.css"&gt;</pre></div>

                    <div class="exercise">
                        Create an HTML heading and style it using external CSS.
                    </div>
                `
            },
            {
                title: "CSS Selectors",
                body: `
                    <h2>What are CSS Selectors?</h2>
                    <p>Selectors identify which HTML elements should receive styles.</p>

                    <div class="example"><pre>/* Element selector */
p {
    color: blue;
}

/* Class selector */
.title {
    color: red;
}

/* ID selector */
#header {
    background: black;
}

/* Universal selector */
* {
    margin: 0;
}</pre></div>

                    <h2>Other Selectors</h2>
                    <div class="example"><pre>h1, h2 {
    color: green;
}

div p {
    font-size: 18px;
}

button:hover {
    background: blue;
}</pre></div>

                    <div class="exercise">
                        Create three paragraphs and style each using element, class and ID selectors.
                    </div>
                `
            },
            {
                title: "CSS Colors and Backgrounds",
                body: `
                    <h2>CSS Colors</h2>
                    <p>CSS supports named colors, hexadecimal, RGB and HSL values.</p>

                    <div class="example"><pre>h1 {
    color: red;
}

p {
    color: #155eef;
}

body {
    background-color: rgb(240, 245, 255);
}</pre></div>

                    <h2>Background Images</h2>
                    <div class="example"><pre>body {
    background-image:
    url("background.jpg");

    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}</pre></div>

                    <h2>Gradient Backgrounds</h2>
                    <div class="example"><pre>body {
    background: linear-gradient(
        90deg,
        blue,
        purple
    );
}</pre></div>

                    <div class="exercise">
                        Design a webpage with a gradient background and different text colours.
                    </div>
                `
            },
            {
                title: "CSS Box Model",
                body: `
                    <h2>Understanding the Box Model</h2>
                    <p>Every HTML element can be understood as a rectangular box.</p>

                    <ul>
                        <li>Content: The actual text or image.</li>
                        <li>Padding: Space inside the border.</li>
                        <li>Border: The edge surrounding the element.</li>
                        <li>Margin: Space outside the border.</li>
                    </ul>

                    <div class="example"><pre>.box {
    width: 300px;
    padding: 20px;
    border: 2px solid blue;
    margin: 30px;
    box-sizing: border-box;
}</pre></div>

                    <h2>Width and Height</h2>
                    <div class="example"><pre>div {
    width: 300px;
    height: 200px;
}</pre></div>

                    <div class="exercise">
                        Create a box with a width, height, padding, margin and border.
                    </div>
                `
            },
            {
                title: "CSS Flexbox and Grid",
                body: `
                    <h2>Flexbox</h2>
                    <p>Flexbox helps arrange elements in rows or columns.</p>

                    <div class="example"><pre>.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
}</pre></div>

                    <h2>CSS Grid</h2>
                    <p>Grid allows you to create layouts with rows and columns.</p>

                    <div class="example"><pre>.container {
    display: grid;
    grid-template-columns:
        repeat(3, 1fr);
    gap: 20px;
}</pre></div>

                    <h2>Flexbox vs Grid</h2>
                    <p>Flexbox is useful for one-dimensional layouts, while Grid is useful for two-dimensional layouts.</p>

                    <div class="exercise">
                        Create three cards using Flexbox and another three cards using Grid.
                    </div>
                `
            },
            {
                title: "CSS Positioning",
                body: `
                    <h2>Position Properties</h2>
                    <div class="example"><pre>/* Normal positioning */
.box {
    position: static;
}

/* Relative positioning */
.box {
    position: relative;
    top: 10px;
}

/* Absolute positioning */
.box {
    position: absolute;
    top: 20px;
    left: 30px;
}

/* Fixed positioning */
.box {
    position: fixed;
    bottom: 10px;
}

/* Sticky positioning */
nav {
    position: sticky;
    top: 0;
}</pre></div>

                    <h2>Z-index</h2>
                    <p>Z-index controls the stacking order of positioned elements.</p>
                    <div class="example"><pre>.box {
    position: relative;
    z-index: 10;
}</pre></div>

                    <div class="exercise">
                        Create a sticky navigation bar and a fixed button.
                    </div>
                `
            },
            {
                title: "CSS Transitions and Animations",
                body: `
                    <h2>Transitions</h2>
                    <p>Transitions make changes happen smoothly.</p>
                    <div class="example"><pre>button {
    background: blue;
    transition: 0.4s;
}

button:hover {
    background: purple;
    transform: scale(1.1);
}</pre></div>

                    <h2>Animations</h2>
                    <div class="example"><pre>@keyframes move {
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(100px);
    }
}

.box {
    animation: move 2s infinite alternate;
}</pre></div>

                    <div class="exercise">
                        Create a button with a hover transition and a box with an animation.
                    </div>
                `
            },
            {
                title: "Responsive Web Design",
                body: `
                    <h2>What is Responsive Design?</h2>
                    <p>Responsive design allows websites to adapt to different screen sizes.</p>

                    <h2>Media Queries</h2>
                    <div class="example"><pre>body {
    background: white;
}

@media (max-width: 600px) {
    body {
        background: lightblue;
    }

    .container {
        display: block;
    }
}</pre></div>

                    <h2>Viewport</h2>
                    <div class="example"><pre>&lt;meta name="viewport"
content="width=device-width,
initial-scale=1.0"&gt;</pre></div>

                    <div class="exercise">
                        Build a responsive navigation bar that changes on mobile screens.
                    </div>
                `
            }
        ]
    },

    python: {
        name: "Python",
        icon: "🐍",
        description: "Learn Python programming from the basics.",
        lessons: [
            {
                title: "Introduction to Python",
                body: `
                    <h2>What is Python?</h2>
                    <p>Python is a high-level, general-purpose programming language known for its readable syntax.</p>

                    <h2>First Python Program</h2>
                    <div class="example"><pre>print("Hello World!")</pre></div>

                    <p>print() displays information on the screen.</p>

                    <h2>Python Comments</h2>
                    <div class="example"><pre># This is a comment
print("Welcome")</pre></div>

                    <div class="exercise">
                        Write a program that displays your name, school and favourite programming language.
                    </div>
                `
            },
            {
                title: "Python Variables and Data Types",
                body: `
                    <h2>Variables</h2>
                    <p>A variable stores information in a program.</p>

                    <div class="example"><pre>name = "Abu"
age = 19
height = 1.75
is_student = True

print(name)
print(age)</pre></div>

                    <h2>Python Data Types</h2>
                    <ul>
                        <li>str: Text</li>
                        <li>int: Whole numbers</li>
                        <li>float: Decimal numbers</li>
                        <li>bool: True or False</li>
                        <li>list: Ordered collection</li>
                        <li>tuple: Ordered immutable collection</li>
                        <li>dict: Key-value collection</li>
                        <li>set: Collection of unique values</li>
                    </ul>

                    <div class="example"><pre>name = "John"
age = 20
price = 15.5
active = True

print(type(name))
print(type(age))</pre></div>

                    <div class="exercise">
                        Create five variables using different Python data types.
                    </div>
                `
            },
            {
                title: "Python Operators",
                body: `
                    <h2>Arithmetic Operators</h2>
                    <div class="example"><pre>a = 10
b = 3

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a // b)
print(a % b)
print(a ** b)</pre></div>

                    <h2>Comparison Operators</h2>
                    <div class="example"><pre>print(10 > 5)
print(10 < 5)
print(10 == 10)
print(10 != 5)
print(10 >= 10)</pre></div>

                    <h2>Logical Operators</h2>
                    <div class="example"><pre>age = 20

print(age > 18 and age < 30)
print(age < 18 or age > 60)
print(not age > 18)</pre></div>

                    <div class="exercise">
                        Create a calculator that performs addition, subtraction, multiplication and division.
                    </div>
                `
            },
            {
                title: "Python Input and Output",
                body: `
                    <h2>Taking User Input</h2>
                    <p>The input() function receives information from users.</p>

                    <div class="example"><pre>name = input("Enter your name: ")

print("Welcome", name)</pre></div>

                    <h2>Converting Data Types</h2>
                    <div class="example"><pre>age = int(input("Enter your age: "))

print(age + 1)</pre></div>

                    <h2>String Formatting</h2>
                    <div class="example"><pre>name = "Abu"
age = 19

print(f"My name is {name}")
print(f"I am {age} years old")</pre></div>

                    <div class="exercise">
                        Create a program that asks for a student's name, age and course, then displays the information.
                    </div>
                `
            },
            {
                title: "Python Conditional Statements",
                body: `
                    <h2>What are Conditions?</h2>
                    <p>Conditions allow programs to make decisions.</p>

                    <div class="example"><pre>age = int(input("Enter age: "))

if age >= 18:
    print("Eligible")
else:
    print("Not eligible")</pre></div>

                    <h2>Using elif</h2>
                    <div class="example"><pre>marks = 75

if marks >= 80:
    print("Excellent")
elif marks >= 60:
    print("Good")
elif marks >= 50:
    print("Pass")
else:
    print("Fail")</pre></div>

                    <p>Python uses indentation to define code blocks.</p>

                    <div class="exercise">
                        Create a grading program that accepts marks and displays a grade.
                    </div>
                `
            },
            {
                title: "Python Loops",
                body: `
                    <h2>For Loop</h2>
                    <div class="example"><pre>for i in range(1, 6):
    print(i)</pre></div>

                    <h2>While Loop</h2>
                    <div class="example"><pre>count = 1

while count <= 5:
    print(count)
    count += 1</pre></div>

                    <h2>Break and Continue</h2>
                    <div class="example"><pre>for i in range(1, 10):
    if i == 5:
        break
    print(i)</pre></div>

                    <div class="exercise">
                        Create a multiplication table program using a for loop.
                    </div>
                `
            },
            {
                title: "Python Lists, Tuples and Dictionaries",
                body: `
                    <h2>Lists</h2>
                    <div class="example"><pre>students = ["Abu", "John", "Mary"]

print(students[0])

students.append("Peter")
students.remove("John")

print(students)</pre></div>

                    <h2>Tuples</h2>
                    <div class="example"><pre>colors = ("Red", "Blue", "Green")
print(colors[1])</pre></div>

                    <h2>Dictionaries</h2>
                    <div class="example"><pre>student = {
    "name": "Abu",
    "age": 19,
    "course": "HDIT"
}

print(student["name"])</pre></div>

                    <h2>Sets</h2>
                    <div class="example"><pre>numbers = {1, 2, 3, 3}
print(numbers)</pre></div>

                    <div class="exercise">
                        Create a list of students, add two students and display all the names.
                    </div>
                `
            },
            {
                title: "Python Functions",
                body: `
                    <h2>What is a Function?</h2>
                    <p>A function is a reusable block of code designed to perform a particular task.</p>

                    <div class="example"><pre>def greet():
    print("Welcome to Python")

greet()</pre></div>

                    <h2>Functions with Parameters</h2>
                    <div class="example"><pre>def greet(name):
    print("Hello", name)

greet("Abu")</pre></div>

                    <h2>Return Statements</h2>
                    <div class="example"><pre>def add(a, b):
    return a + b

result = add(10, 5)
print(result)</pre></div>

                    <div class="exercise">
                        Create a function that accepts two numbers and returns their multiplication.
                    </div>
                `
            },
            {
                title: "Python File Handling and Exceptions",
                body: `
                    <h2>Writing to a File</h2>
                    <div class="example"><pre>with open("notes.txt", "w") as file:
    file.write("Learning Python")</pre></div>

                    <h2>Reading a File</h2>
                    <div class="example"><pre>with open("notes.txt", "r") as file:
    content = file.read()
    print(content)</pre></div>

                    <h2>Exception Handling</h2>
                    <div class="example"><pre>try:
    number = int(input("Enter number: "))
    print(number)
except ValueError:
    print("Invalid number")</pre></div>

                    <div class="exercise">
                        Write a program that saves a student's name and reads it from a text file.
                    </div>
                `
            }
        ]
    },

    cpp: {
        name: "C++",
        icon: "⚙️",
        description: "Develop programming and problem-solving skills using C++.",
        lessons: [
            {
                title: "Introduction to C++",
                body: `
                    <h2>What is C++?</h2>
                    <p>C++ is a general-purpose programming language used for software, games, operating systems and many other applications.</p>

                    <h2>Your First C++ Program</h2>
                    <div class="example"><pre>#include &lt;iostream&gt;
using namespace std;

int main() {
    cout &lt;&lt; "Hello World!";
    return 0;
}</pre></div>

                    <h2>Explanation</h2>
                    <ul>
                        <li>iostream: Provides input and output tools.</li>
                        <li>using namespace std: Allows standard library names without the std prefix.</li>
                        <li>main(): Program execution starts here.</li>
                        <li>cout: Displays output.</li>
                        <li>return 0: Indicates successful completion.</li>
                    </ul>

                    <div class="exercise">
                        Write a C++ program that displays your name and school.
                    </div>
                `
            },
            {
                title: "C++ Variables and Data Types",
                body: `
                    <h2>Variables</h2>
                    <p>Variables store data in a program.</p>

                    <div class="example"><pre>#include &lt;iostream&gt;
using namespace std;

int main() {
    int age = 19;
    float price = 20.5;
    double salary = 5000.75;
    char grade = 'A';
    string name = "Abu";
    bool passed = true;

    cout &lt;&lt; name;
    return 0;
}</pre></div>

                    <h2>Common Data Types</h2>
                    <ul>
                        <li>int: Whole numbers.</li>
                        <li>float: Decimal numbers.</li>
                        <li>double: Higher precision decimals.</li>
                        <li>char: Single characters.</li>
                        <li>string: Text.</li>
                        <li>bool: True or false.</li>
                    </ul>

                    <div class="exercise">
                        Declare variables for a student's name, age, marks and grade.
                    </div>
                `
            },
            {
                title: "C++ Input and Output",
                body: `
                    <h2>Output with cout</h2>
                    <div class="example"><pre>cout &lt;&lt; "Welcome to C++";</pre></div>

                    <h2>Input with cin</h2>
                    <div class="example"><pre>#include &lt;iostream&gt;
using namespace std;

int main() {
    string name;

    cout &lt;&lt; "Enter your name: ";
    cin &gt;&gt; name;

    cout &lt;&lt; "Welcome " &lt;&lt; name;

    return 0;
}</pre></div>

                    <h2>getline()</h2>
                    <div class="example"><pre>string fullname;

cout &lt;&lt; "Enter full name: ";
getline(cin, fullname);</pre></div>

                    <div class="exercise">
                        Write a program that asks for a student's name, registration number and course.
                    </div>
                `
            },
            {
                title: "C++ Operators",
                body: `
                    <h2>Arithmetic Operators</h2>
                    <div class="example"><pre>int a = 10;
int b = 5;

cout &lt;&lt; a + b;
cout &lt;&lt; a - b;
cout &lt;&lt; a * b;
cout &lt;&lt; a / b;
cout &lt;&lt; a % b;</pre></div>

                    <h2>Comparison Operators</h2>
                    <div class="example"><pre>cout &lt;&lt; (10 > 5);
cout &lt;&lt; (10 == 10);
cout &lt;&lt; (10 != 5);</pre></div>

                    <h2>Logical Operators</h2>
                    <div class="example"><pre>&&  // AND
||  // OR
!   // NOT</pre></div>

                    <div class="exercise">
                        Create a calculator that performs the five arithmetic operations.
                    </div>
                `
            },
            {
                title: "C++ Conditional Statements",
                body: `
                    <h2>If and Else</h2>
                    <div class="example"><pre>int age = 20;

if (age >= 18) {
    cout &lt;&lt; "Eligible";
}
else {
    cout &lt;&lt; "Not eligible";
}</pre></div>

                    <h2>Else If</h2>
                    <div class="example"><pre>int marks = 75;

if (marks >= 80) {
    cout &lt;&lt; "Excellent";
}
else if (marks >= 60) {
    cout &lt;&lt; "Good";
}
else {
    cout &lt;&lt; "Needs improvement";
}</pre></div>

                    <h2>Switch Statements</h2>
                    <div class="example"><pre>int choice = 2;

switch(choice) {
    case 1:
        cout &lt;&lt; "One";
        break;

    case 2:
        cout &lt;&lt; "Two";
        break;

    default:
        cout &lt;&lt; "Invalid";
}</pre></div>

                    <div class="exercise">
                        Create a grading system using if, else if and else.
                    </div>
                `
            },
            {
                title: "C++ Loops",
                body: `
                    <h2>For Loop</h2>
                    <div class="example"><pre>for(int i = 1; i <= 5; i++) {
    cout &lt;&lt; i &lt;&lt; endl;
}</pre></div>

                    <h2>While Loop</h2>
                    <div class="example"><pre>int i = 1;

while(i <= 5) {
    cout &lt;&lt; i &lt;&lt; endl;
    i++;
}</pre></div>

                    <h2>Do While Loop</h2>
                    <div class="example"><pre>int i = 1;

do {
    cout &lt;&lt; i &lt;&lt; endl;
    i++;
} while(i <= 5);</pre></div>

                    <div class="exercise">
                        Write a program to display the multiplication table of a number.
                    </div>
                `
            },
            {
                title: "C++ Arrays",
                body: `
                    <h2>What is an Array?</h2>
                    <p>An array stores multiple values of the same data type under one variable name.</p>

                    <div class="example"><pre>int numbers[5] = {10, 20, 30, 40, 50};

cout &lt;&lt; numbers[0];</pre></div>

                    <h2>Looping Through Arrays</h2>
                    <div class="example"><pre>for(int i = 0; i < 5; i++) {
    cout &lt;&lt; numbers[i] &lt;&lt; endl;
}</pre></div>

                    <h2>Two-Dimensional Arrays</h2>
                    <div class="example"><pre>int matrix[2][2] = {
    {1, 2},
    {3, 4}
};

cout &lt;&lt; matrix[0][1];</pre></div>

                    <div class="exercise">
                        Create an array containing five student marks and calculate their total.
                    </div>
                `
            },
            {
                title: "C++ Functions",
                body: `
                    <h2>What is a Function?</h2>
                    <p>A function is a reusable block of code that performs a specific task.</p>

                    <div class="example"><pre>void greet() {
    cout &lt;&lt; "Hello Developer!";
}

int main() {
    greet();
    return 0;
}</pre></div>

                    <h2>Parameters</h2>
                    <div class="example"><pre>int add(int a, int b) {
    return a + b;
}

int main() {
    cout &lt;&lt; add(10, 5);
    return 0;
}</pre></div>

                    <div class="exercise">
                        Write a function that accepts two numbers and returns their sum.
                    </div>
                `
            },
            {
                title: "C++ Pointers and References",
                body: `
                    <h2>Pointers</h2>
                    <p>A pointer stores the memory address of another variable.</p>
                    <div class="example"><pre>int number = 10;
int *ptr = &number;

cout &lt;&lt; number &lt;&lt; endl;
cout &lt;&lt; *ptr;</pre></div>

                    <h2>References</h2>
                    <p>A reference is another name for an existing variable.</p>
                    <div class="example"><pre>int number = 10;
int &ref = number;

ref = 20;

cout &lt;&lt; number;</pre></div>

                    <div class="exercise">
                        Declare an integer and a pointer that stores its address.
                    </div>
                `
            },
            {
                title: "C++ Object-Oriented Programming",
                body: `
                    <h2>Introduction to OOP</h2>
                    <p>Object-oriented programming organizes programs around classes and objects.</p>

                    <h2>Classes and Objects</h2>
                    <div class="example"><pre>class Student {
public:
    string name;
    int age;

    void display() {
        cout &lt;&lt; name;
    }
};

int main() {
    Student student1;

    student1.name = "Abu";
    student1.age = 19;

    student1.display();

    return 0;
}</pre></div>

                    <h2>Four Main OOP Concepts</h2>
                    <ul>
                        <li>Encapsulation</li>
                        <li>Inheritance</li>
                        <li>Polymorphism</li>
                        <li>Abstraction</li>
                    </ul>

                    <div class="exercise">
                        Create a Student class with name, age and a display function.
                    </div>
                `
            }
        ]
    },

    sql: {
        name: "SQL",
        icon: "🗄️",
        description: "Learn database creation, queries and management.",
        lessons: [
            {
                title: "Introduction to SQL",
                body: `
                    <h2>What is SQL?</h2>
                    <p>SQL stands for Structured Query Language. It is used to create, retrieve, update and manage data in relational databases.</p>

                    <h2>What is a Database?</h2>
                    <p>A database is an organized collection of information.</p>

                    <h2>Examples of Database Systems</h2>
                    <ul>
                        <li>MySQL</li>
                        <li>Microsoft SQL Server</li>
                        <li>PostgreSQL</li>
                        <li>SQLite</li>
                    </ul>

                    <h2>Basic SQL Query</h2>
                    <div class="example"><pre>SELECT * FROM Students;</pre></div>

                    <p>SELECT retrieves information and * means all columns.</p>

                    <div class="exercise">
                        Explain what a database is and name three database management systems.
                    </div>
                `
            },
            {
                title: "Creating Databases and Tables",
                body: `
                    <h2>Creating a Database</h2>
                    <div class="example"><pre>CREATE DATABASE SchoolDB;</pre></div>

                    <h2>Selecting a Database</h2>
                    <div class="example"><pre>USE SchoolDB;</pre></div>

                    <h2>Creating a Table</h2>
                    <div class="example"><pre>CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    FullName VARCHAR(100),
    Age INT,
    Course VARCHAR(50)
);</pre></div>

                    <h2>Data Types</h2>
                    <ul>
                        <li>INT: Whole numbers.</li>
                        <li>VARCHAR: Variable-length text.</li>
                        <li>DATE: Dates.</li>
                        <li>DECIMAL: Exact decimal values.</li>
                        <li>BIT: Boolean-like values in SQL Server.</li>
                    </ul>

                    <div class="exercise">
                        Create a database called CollegeDB and a table called Students.
                    </div>
                `
            },
            {
                title: "INSERT, SELECT and WHERE",
                body: `
                    <h2>Inserting Data</h2>
                    <div class="example"><pre>INSERT INTO Students
(StudentID, FullName, Age, Course)
VALUES
(1, 'Abu Bangura', 19, 'HDIT');</pre></div>

                    <h2>Selecting Data</h2>
                    <div class="example"><pre>SELECT * FROM Students;

SELECT FullName, Course
FROM Students;</pre></div>

                    <h2>WHERE Clause</h2>
                    <div class="example"><pre>SELECT * FROM Students
WHERE Age = 19;</pre></div>

                    <h2>Other Conditions</h2>
                    <div class="example"><pre>SELECT * FROM Students
WHERE Age > 18;

SELECT * FROM Students
WHERE Course = 'HDIT';</pre></div>

                    <div class="exercise">
                        Insert three students and retrieve students whose age is greater than 18.
                    </div>
                `
            },
            {
                title: "UPDATE and DELETE",
                body: `
                    <h2>UPDATE</h2>
                    <p>UPDATE modifies existing records.</p>
                    <div class="example"><pre>UPDATE Students
SET Course = 'Computer Science'
WHERE StudentID = 1;</pre></div>

                    <h2>DELETE</h2>
                    <p>DELETE removes selected records.</p>
                    <div class="example"><pre>DELETE FROM Students
WHERE StudentID = 1;</pre></div>

                    <h2>Important</h2>
                    <p>Always use a suitable WHERE condition when changing or deleting specific records. Without it, an operation may affect every record.</p>

                    <div class="exercise">
                        Update a student's course and delete a student using their registration number.
                    </div>
                `
            },
            {
                title: "SQL Operators and Sorting",
                body: `
                    <h2>AND and OR</h2>
                    <div class="example"><pre>SELECT * FROM Students
WHERE Age > 18 AND Course = 'HDIT';

SELECT * FROM Students
WHERE Age = 18 OR Age = 19;</pre></div>

                    <h2>BETWEEN</h2>
                    <div class="example"><pre>SELECT * FROM Students
WHERE Age BETWEEN 18 AND 25;</pre></div>

                    <h2>LIKE</h2>
                    <div class="example"><pre>SELECT * FROM Students
WHERE FullName LIKE 'A%';</pre></div>

                    <h2>ORDER BY</h2>
                    <div class="example"><pre>SELECT * FROM Students
ORDER BY FullName ASC;

SELECT * FROM Students
ORDER BY Age DESC;</pre></div>

                    <div class="exercise">
                        Retrieve students aged between 18 and 25 and arrange their names alphabetically.
                    </div>
                `
            },
            {
                title: "SQL Aggregate Functions",
                body: `
                    <h2>Common Aggregate Functions</h2>
                    <ul>
                        <li>COUNT(): Counts records.</li>
                        <li>SUM(): Adds values.</li>
                        <li>AVG(): Calculates average.</li>
                        <li>MIN(): Finds the smallest value.</li>
                        <li>MAX(): Finds the largest value.</li>
                    </ul>

                    <div class="example"><pre>SELECT COUNT(*) FROM Students;

SELECT AVG(Age) FROM Students;

SELECT MAX(Age) FROM Students;

SELECT MIN(Age) FROM Students;</pre></div>

                    <h2>GROUP BY</h2>
                    <div class="example"><pre>SELECT Course, COUNT(*)
FROM Students
GROUP BY Course;</pre></div>

                    <h2>HAVING</h2>
                    <div class="example"><pre>SELECT Course, COUNT(*)
FROM Students
GROUP BY Course
HAVING COUNT(*) > 2;</pre></div>

                    <div class="exercise">
                        Calculate the total number of students and count students in each course.
                    </div>
                `
            },
            {
                title: "SQL Joins",
                body: `
                    <h2>What are Joins?</h2>
                    <p>Joins combine related information from two or more tables.</p>

                    <h2>INNER JOIN</h2>
                    <div class="example"><pre>SELECT Students.FullName,
       Courses.CourseName
FROM Students
INNER JOIN Courses
ON Students.CourseID = Courses.CourseID;</pre></div>

                    <h2>LEFT JOIN</h2>
                    <div class="example"><pre>SELECT *
FROM Students
LEFT JOIN Courses
ON Students.CourseID = Courses.CourseID;</pre></div>

                    <h2>RIGHT JOIN</h2>
                    <div class="example"><pre>SELECT *
FROM Students
RIGHT JOIN Courses
ON Students.CourseID = Courses.CourseID;</pre></div>

                    <h2>Join Types</h2>
                    <ul>
                        <li>INNER JOIN: Matching records.</li>
                        <li>LEFT JOIN: All left table records and matching right records.</li>
                        <li>RIGHT JOIN: All right table records and matching left records.</li>
                        <li>FULL OUTER JOIN: All records from both tables where supported.</li>
                    </ul>

                    <div class="exercise">
                        Create Students and Courses tables and retrieve student names with their course names.
                    </div>
                `
            },
            {
                title: "Primary Keys and Foreign Keys",
                body: `
                    <h2>Primary Key</h2>
                    <p>A primary key uniquely identifies each record in a table.</p>

                    <div class="example"><pre>CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    FullName VARCHAR(100)
);</pre></div>

                    <h2>Foreign Key</h2>
                    <p>A foreign key creates a relationship between tables.</p>

                    <div class="example"><pre>CREATE TABLE Courses (
    CourseID INT PRIMARY KEY,
    CourseName VARCHAR(100)
);

CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    FullName VARCHAR(100),
    CourseID INT,
    FOREIGN KEY (CourseID)
    REFERENCES Courses(CourseID)
);</pre></div>

                    <h2>Other Constraints</h2>
                    <ul>
                        <li>NOT NULL</li>
                        <li>UNIQUE</li>
                        <li>DEFAULT</li>
                        <li>CHECK</li>
                    </ul>

                    <div class="exercise">
                        Create two related tables using primary and foreign keys.
                    </div>
                `
            },
            {
                title: "Database Normalization",
                body: `
                    <h2>What is Normalization?</h2>
                    <p>Normalization organizes database tables to reduce unnecessary duplication and improve data consistency.</p>

                    <h2>First Normal Form (1NF)</h2>
                    <p>Each field should contain a single value, and records should be organized consistently.</p>

                    <h2>Second Normal Form (2NF)</h2>
                    <p>A table must satisfy 1NF and every non-key attribute must depend on the whole candidate key, not just part of a composite key.</p>

                    <h2>Third Normal Form (3NF)</h2>
                    <p>A table must satisfy 2NF and non-key attributes should not depend transitively on a candidate key.</p>

                    <h2>Example</h2>
                    <div class="example"><pre>Students
StudentID | StudentName

Courses
CourseID | CourseName

Enrollments
StudentID | CourseID</pre></div>

                    <div class="exercise">
                        Explain 1NF, 2NF and 3NF and identify why separating student and course information can be useful.
                    </div>
                `
            },
            {
                title: "SQL Views and Permissions",
                body: `
                    <h2>Creating a View</h2>
                    <p>A view is a virtual table based on a SQL query.</p>

                    <div class="example"><pre>CREATE VIEW StudentView AS
SELECT FullName, Course
FROM Students;</pre></div>

                    <h2>Using a View</h2>
                    <div class="example"><pre>SELECT * FROM StudentView;</pre></div>

                    <h2>Granting Permissions</h2>
                    <div class="example"><pre>GRANT SELECT
ON Students
TO user1;</pre></div>

                    <h2>Revoking Permissions</h2>
                    <div class="example"><pre>REVOKE SELECT
ON Students
FROM user1;</pre></div>

                    <p>Exact permission syntax and user management vary between SQL Server and MySQL.</p>

                    <div class="exercise">
                        Create a view displaying student names and courses. Practise granting and revoking SELECT permission in your database system.
                    </div>
                `
            }
        ]
    }
};


// DISPLAY COURSE CARDS

function createCourseCard(key) {
    const course = courses[key];

    return `
        <div class="course-card">
            <div class="course-icon">${course.icon}</div>
            <h3>${course.name}</h3>
            <p>${course.description}</p>
            <button onclick="openCourse('${key}')">
                Start Learning →
            </button>
        </div>
    `;
}

function loadCourses() {
    const cards = Object.keys(courses)
        .map(key => createCourseCard(key))
        .join("");

    document.getElementById("homeCourses").innerHTML = cards;
    document.getElementById("allCourses").innerHTML = cards;
}

loadCourses();


// PAGE NAVIGATION

function showPage(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(page).classList.add("active");

    document.getElementById("navMenu").classList.remove("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("show");
}


// COURSE LESSON NAVIGATION

let currentCourse = "";
let currentLesson = 0;

function openCourse(key) {
    if (!courses[key]) return;

    currentCourse = key;
    currentLesson = 0;

    document.getElementById("sidebarTitle").textContent =
        courses[key].name + " Lessons";

    renderLessonMenu();
    displayLesson();

    showPage("lesson");
}

function renderLessonMenu() {
    const course = courses[currentCourse];

    document.getElementById("lessonMenu").innerHTML =
        course.lessons.map((lesson, index) => `
            <button
                class="lesson-link ${index === currentLesson ? 'selected' : ''}"
                onclick="selectLesson(${index})">
                ${index + 1}. ${lesson.title}
            </button>
        `).join("");
}

function selectLesson(index) {
    const lessons = courses[currentCourse].lessons;

    if (index < 0 || index >= lessons.length) return;

    currentLesson = index;

    renderLessonMenu();
    displayLesson();

    document.querySelector(".lesson-content").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function displayLesson() {
    const lesson = courses[currentCourse].lessons[currentLesson];

    document.getElementById("lessonTitle").textContent =
        lesson.title;

    document.getElementById("lessonBody").innerHTML =
        lesson.body;

    renderLessonMenu();
}

function nextLesson() {
    const total = courses[currentCourse].lessons.length;

    if (currentLesson < total - 1) {
        selectLesson(currentLesson + 1);
    } else {
        alert("Congratulations! You have completed this course.");
    }
}

function previousLesson() {
    if (currentLesson > 0) {
        selectLesson(currentLesson - 1);
    }
}


// HTML, CSS AND JAVASCRIPT PLAYGROUND

function runCode() {
    const html = document.getElementById("htmlCode").value;
    const css = document.getElementById("cssCode").value;
    const js = document.getElementById("jsCode").value;

    const output = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>${css}</style>
        </head>
        <body>
            ${html}
            <script>
                try {
                    ${js}
                } catch (error) {
                    document.body.insertAdjacentHTML(
                        'beforeend',
                        '<pre style="color:red">JavaScript error: ' +
                        String(error.message) + '</pre>'
                    );
                }
            <\/script>
        </body>
        </html>
    `;

    document.getElementById("preview").srcdoc = output;
}

// Display the initial playground example
runCode();
