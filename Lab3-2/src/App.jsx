import { useState } from 'react';
import Test1 from './page/test1';
import logoImg from './assets/CMU_SUB-LOGO-03.png';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const containerWidth = currentPage === 'test1' ? 'max-w-7xl' : 'max-w-md';

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4 transition-all duration-300">
      
      <header className={`w-full ${containerWidth} bg-white p-6 rounded-t-xl shadow-md border-b flex flex-col items-center transition-all duration-300`}>
        <nav className="flex mb-4 text-blue-600 font-semibold">
          <button onClick={() => setCurrentPage('test1')} className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-6 rounded-l-lg focus:outline-none transition-colors">Home</button>
          <button onClick={() => setCurrentPage('login')} className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-6 rounded-r-lg focus:outline-none transition-colors"
          >Go to Login</button>
        </nav>
        <img src={logoImg} alt="CAMT Logo" className="w-48 h-auto" />
      </header>

      <main className={`w-full ${containerWidth} bg-white p-8 rounded-b-xl shadow-md transition-all duration-300`}>
        {currentPage !== 'test1' && <p className="text-gray-400 text-sm text-center mb-6"></p>}

        {currentPage === 'test1' ? (
          
          <div className="animate-fade-in text-left">
             <Test1 />
          </div>

        ) : currentPage === 'login' ? (
          
<div className="animate-fade-in">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">หน้า Login</h1>
            <form action="/sendLogin" method="POST" className="flex flex-col gap-4">
              
              <div>
                <label htmlFor="username" className="block text-gray-800 font-semibold mb-2">Username</label>
                <input type="text" id="username" name="username" placeholder='gmail' required 
                       className="w-full bg-slate-800 text-gray-200 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-gray-800 font-semibold mb-2">Password</label>
                <input type="password" id="password" name="password" placeholder='password' required 
                       className="w-full bg-slate-800 text-gray-200 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              
              <div className="flex gap-3 mt-4">
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors">Login</button>
                <button type="button" onClick={() => setCurrentPage('signin')} className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-lg transition-colors">Sign in</button>
              </div>
              
              <div className="text-center mt-4">
                <button type="reset" className="text-blue-500 hover:underline font-medium focus:outline-none">
                  Reset
                </button>
              </div>

            </form>
          </div>

        ) : (

          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">หน้า Sign In</h2>
            <form action="/sendLogin" method="POST" className="flex flex-col gap-4">
              <div>
                <label htmlFor="username" className="block text-gray-700 font-semibold mb-1">Username (Email):</label>
                <input type="email" id="username" name="username" required 
                       className="w-full bg-slate-800 text-gray-200 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="password" className="block text-gray-700 font-semibold mb-1">Password:</label>
                <input type="password" id="password" name="password" required 
                       className="w-full bg-slate-800 text-gray-200 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label htmlFor="firstname" className="block text-gray-700 font-semibold mb-1">ชื่อ:</label>
                  <input type="text" id="firstname" name="firstname" className="w-full bg-slate-800 text-gray-200 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="flex-1">
                  <label htmlFor="lastname" className="block text-gray-700 font-semibold mb-1">สกุล:</label>
                  <input type="text" id="lastname" name="lastname" className="w-full bg-slate-800 text-gray-200 border-transparent rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              
              <div className="flex gap-3 mt-4">
                <button type="submit" className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg transition-colors">Submit</button>
                <button type="button" onClick={() => setCurrentPage('login')} className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 rounded-lg transition-colors">Login</button>
              </div>
              
              <p className="text-center mt-6">
                <button type="reset" className="text-blue-500 hover:underline font-medium">
                  Reset
                </button>
              </p>
            </form>
          </div>
        )}
      </main>

      <footer className={`w-full ${containerWidth} mt-8 text-center flex flex-col items-center transition-all duration-300`}>
        <p className="text-gray-500 italic mb-4">ที่อยู่ camt มช</p>
        
        <div className="w-full overflow-hidden rounded-xl shadow-md border border-gray-300">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5145.674070959384!2d98.95323537989744!3d18.799257091184813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30da3a6bf542deb3%3A0x85fbac3033920444!2z4Lin4Li04LiX4Lii4Liy4Lil4Lix4Lii4Lio4Li04Lil4Lib4LiwIOC4quC4t-C5iOC4rSDguYHguKXguLDguYDguJfguITguYLguJnguYLguKXguKLguLUg4Lih4Lir4Liy4Lin4Li04LiX4Lii4Liy4Lil4Lix4Lii4LmA4LiK4Li14Lii4LiH4LmD4Lir4Lih4LmI!5e0!3m2!1sth!2sth!4v1784004440491!5m2!1sth!2sth" 
            width="100%" 
            height="250" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </footer>
      
    </div>
  );
}

export default App;