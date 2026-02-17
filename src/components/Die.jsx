export default function Die(props) {
  const styles = {
    backgroundColor: props.isHeld ? "#59E391" : "white",
  };
  return (
    <>
      <button
        style={styles}
        aria-pressed={props.held}
        aria-label={`Die with value ${props.value}, 
            ${props.isHeld ? "held" : "not held"}`}
        onClick={() => {
          props.hold(props.id);
        }}
      >
        {props.value}
      </button>
    </>
  );
}
