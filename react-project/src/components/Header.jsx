import chefIcon from "./assets/chef-claude-icon.png"

export default function Header(){
    return (
        <header>
            <img  src={chefIcon} alt="icon" className="chef-icon" />
            <h1>Chef Claude</h1>
        </header>
    )
}