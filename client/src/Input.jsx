function Input (props){
    return (
            <input {...props} className={"bg-reddit-dark-brighter text-reddit-text p-2 border border-reddit-dark-brightest rounded-md block " + props.className} />
    )
}

export default Input