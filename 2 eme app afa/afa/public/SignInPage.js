import React from 'react';

const SignInPage = () => {
  return (
    <div>
      <h1>Sign In Page</h1>
      <form>
        <label>Email Address</label>
        <input type="email" required />
        
        <label>Password</label>
        <input type="password" required />
        
        <button type="submit">Sign In</button>
      </form>
    </div>
  );
};

export default SignInPage;
