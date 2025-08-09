
const Grid = (props) => {

    return (
        <div className=" grid-cols-4 gap-x-10 gap-y-8 w-full flex flex-wrap">

            {props.data.map((el, index) => (
                <div key={index} className={`rounded-md w-72 relative h-40 duration-300 cursor-pointer hover:shadow-lg hover:shadow-gray-300 ${el.style}`} onClick={() => props.clickHandler(el)}>
                    <span><img className="w-72 h-40 shadow-md"  src={el.imgCont} alt="test" /></span>
                </div>
            ))}

        </div>
    );
}
export default Grid;