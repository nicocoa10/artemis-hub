
function Button(props){
    let classNames = "border border-gray-300 rounded-full px-3 font-bold px-3 text-sm h-8 mt-1 "

    if (props.outline){
        classNames+= "text-gray-300 ";

    }else{
         classNames+= "bg-gray-300 text-reddit-dark "
    }
    return (
        <button {...props} className={classNames + props.className} />

    );

}

export default Button;