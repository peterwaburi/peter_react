const SecondComponent=()=>{

    let message="I love programming";
    const age=18;
    const num=100000;
    const days=365;
    let mon=16000000000;
    return(
        <div>
            <h1>Welcome to my second component</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet omnis voluptates non aspernatur illum quibusdam?</p>

            <p className="ted">{message} and i am {age} years old</p>
            <p>I have {num} in my account</p>
            <p>There are {days} days in a year</p>
            <p>Our country has a networth of {mon}</p>
        </div>
    )
}
export default SecondComponent;

