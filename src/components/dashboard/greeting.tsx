export default function Greeting() {
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good Morning';
    if (hours < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">{getGreeting()}, Jane!</h1>
      <p className="text-muted-foreground">
        Here's a look at your wellness space for today.
      </p>
    </div>
  );
}
