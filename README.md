# Employee Dashboard - React Application# Getting Started with Create React App



A modern Employee Dashboard built with React that allows users to view employee data from an external API and submit new employee information through a form.This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).



## 🚀 Features## Available Scripts



### 📊 Employee DashboardIn the project directory, you can run:

- Fetches employee data from JSONPlaceholder API

- Displays data in a responsive table format### `npm start`

- Shows ID, Name, Email, Phone, and Company information

- Loading states and error handlingRuns the app in the development mode.\

- Refresh functionalityOpen [http://localhost:3000](http://localhost:3000) to view it in your browser.



### 📝 Employee FormThe page will reload when you make changes.\

- Form with fields: Name, Designation, Location, SalaryYou may also see any lint errors in the console.

- Real-time form validation

- Success message with data preview### `npm test`

- Form reset functionality

Launches the test runner in the interactive watch mode.\

### 🧭 NavigationSee the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

- Responsive navigation bar

- Active link highlighting### `npm run build`

- Clean routing between pages

Builds the app for production to the `build` folder.\

## 🛠️ Technologies UsedIt correctly bundles React in production mode and optimizes the build for the best performance.



- **React 18** - Frontend frameworkThe build is minified and the filenames include the hashes.\

- **React Router DOM** - Client-side routingYour app is ready to be deployed!

- **Bootstrap 5** - CSS framework for styling

- **Font Awesome** - IconsSee the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

- **JSONPlaceholder API** - External data source

### `npm run eject`

## 📦 Installation

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

1. Clone the repository:

```bashIf you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

git clone https://github.com/eDwin13-lol/mern-assignment-2.git

cd mern-assignment-2Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

```

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

2. Install dependencies:

```bash## Learn More

npm install

```You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).



3. Start the development server:To learn React, check out the [React documentation](https://reactjs.org/).

```bash

npm start### Code Splitting

```

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Analyzing the Bundle Size

## 🏗️ Project Structure

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

```

src/### Making a Progressive Web App

├── components/

│   ├── Navbar.js          # Navigation componentThis section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

│   ├── Dashboard.js       # Home page with employee list

│   └── EmployeeForm.js    # Employee registration form### Advanced Configuration

├── App.js                 # Main app component with routing

├── App.css                # Custom stylesThis section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

└── index.js               # Entry point

```### Deployment



## 🌐 API EndpointsThis section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)



- **GET** `https://jsonplaceholder.typicode.com/users` - Fetch employee data### `npm run build` fails to minify



## 🎨 Features OverviewThis section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)


### Dashboard Page (`/` or `/home`)
- Fetches and displays employee data in a table
- Responsive design for mobile and desktop
- Loading spinner during data fetch
- Error handling with retry option

### Employee Form (`/employee-form`)
- Form validation for all required fields
- Salary input with number formatting
- Success feedback with submitted data
- Form reset after successful submission

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile phones

## 🎯 Requirements Fulfilled

✅ React library implementation  
✅ Navbar with Home and Employee form links  
✅ Home page shows data from external API  
✅ Data displayed in tabular format with id, name, email  
✅ Employee form with Name, Designation, Location, Salary fields  
✅ Proper routing between pages  
✅ CSS library (Bootstrap) implementation  
✅ Responsive design  

## 🚀 Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App

## 📄 License

This project is created for educational purposes as part of MERN stack learning.

## 👨‍💻 Author

**eDwin13-lol**
- GitHub: [@eDwin13-lol](https://github.com/eDwin13-lol)