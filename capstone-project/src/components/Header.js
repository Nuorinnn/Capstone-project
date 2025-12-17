export default function Header({ navigate }) {
return (
<header>
<h1>Little Lemon</h1>
<nav>
<button onClick={() => navigate("home")}>Home</button>
<button onClick={() => navigate("booking")}>Book</button>
</nav>
</header>
);
}