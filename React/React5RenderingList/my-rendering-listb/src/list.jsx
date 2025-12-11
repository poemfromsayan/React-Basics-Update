
function List(props) {

    const category = props.category;
    const itemsList = props.items;

    const listItems = itemsList.map((item) =>
        <li key={item.id}>
            {item.name}: &nbsp;
            <b>{item.calories}</b></li>
    )

    return(<>
    
        <h2>{category} List</h2>

        <ul>

            {listItems}
            
        </ul>
    
        </>)



}

// Default props might not be working because of deprecation.

List.defaultProps = {
    items: [],
    category: 'General'
}

export default List
