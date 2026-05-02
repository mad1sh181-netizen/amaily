function Greeting({ name ='Mexmon', age = 18 }) {
    return (
        <div>
           {age >= 18 
           ?<h3>Xush kelibsiz, {name}!</h3>
           :<h3>Salom, {name}! Yoshlar uchun bo'lim.</h3>
           }
        </div>
    );
}

export default Greeting;