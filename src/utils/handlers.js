// src/utils/handlers.js
// Utility function to make buttons clickable (simulating navigation/action)

const handleClick = (e) => {
  e.preventDefault(); 
  // For now, buttons just scroll to the top and log a message
  window.scrollTo({ top: 0, behavior: 'smooth' }); 
  console.log('Button clicked! Action simulated.');
};

export default handleClick;