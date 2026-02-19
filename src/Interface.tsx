interface UserProfile {
  username: string;
  email?: string;
}

const Interface = () => {
  const profile1: UserProfile = {
    username: "Alice",
    email: "alice@example.com",
  };

  function formatUser(user: UserProfile): string {
    const email = user.email ?? "Not Provided";
    return `${user.username} - <${email}>`;
  }

  const profile2: UserProfile = {
    username: "Bob",
  };

  return (
    <div>
      <h1>Interface</h1>
      <p>{formatUser(profile1)}</p>
      <p>{formatUser(profile2)}</p>
    </div>
  );
};

export default Interface;
