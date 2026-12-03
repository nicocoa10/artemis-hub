import Button from "./Button"
import Input from "./Input"


function AuthModal (){
    return (
        <div className="w-screen h-screen absolute top-0 left-0 z-20 flex" style={{backgroundColor: 'rgba(0,0,0,.6)'}}>
            <div className="border border-reddit-dark-brightest w-3/4 sm:w-1/2 md:w-1/4 bg-reddit-dark p-5 text-reddit-text self-center mx-auto rounded-md"> 
                <h1 className="text-2xl mb-5">Login</h1>
                <label>
                    <span className="text-reddit-text-darker text-sm">Username:</span>
                    <Input type="text" className="mb-3 w-full"/>
                </label>
                <label>
                    <span className="text-reddit-text-darker text-sm">Password:</span>
                < Input type="password" className="mb-3 w-full" /> 
                </label>
                <Button className='w-full py-2' style={{borderRadius: '.3rem'}}>Log In</Button>               
            <div>
                New to Reddit? <button>Sign Up</button>
            </div>
            </div>
        </div>
    )
}

export default AuthModal