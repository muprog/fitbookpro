export default function Login() {
    const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
console.log(OPENAI_API_KEY)
    return (
      <div className="p-10 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to login</h1>
        <p className="text-lg">Create beautiful AI-powered eBooks with ease.</p>
      </div>
    );
  }
  