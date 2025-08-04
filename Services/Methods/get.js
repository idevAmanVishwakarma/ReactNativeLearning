import baseUrl from "../Constants/baseUrl"

const get = async (endpoint) => {
  try {
    // const response = await fetch(`${baseUrl}${endpoint}`);

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error('GET error:', error);
    throw error;
  }
};

export default get;
