function DashboardCard(props) {

  return (

    <div className="card">

      <h2>{props.value}</h2>

      <p>{props.title}</p>

    </div>

  );

}

export default DashboardCard;