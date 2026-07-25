function ListItem ({ user }) { //destructuring
    return (
        <li style={{ margin: "0.5rem 0" }}>
            <strong>{user.name}</strong> - {user.email}
        </li>
    );
}

export default ListItem;