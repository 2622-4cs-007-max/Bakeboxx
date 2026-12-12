
function EventLab() {
  function sayHello() {
    console.log("Hello!");
  }

  const names = ["Brownies", "Rolls", "Cookies"];

  return (
    <div className="event-lab">
      <button className="event-btn" onClick={sayHello}>
        Say hello
      </button>

      <button
        className="event-btn"
        onClick={() => console.log("Added")}
      >
        Add
      </button>

      {names.map((name) => (
        <button
          className="event-btn"
          key={name}
          onClick={() => console.log("Chosen:", name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default EventLab;

