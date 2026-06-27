function DashboardSection(props) {
  return (
    <div className="section-box">

      <h2>{props.heading}</h2>

      <ul>
        {props.items.map((item, index) => (
          <li key={index}>
            {item}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default DashboardSection;