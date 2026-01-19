import instagram from "../assets/Instagram.svg"
import linkedIn from "../assets/LinkedIn.svg"
import facebook from "../assets/Facebook.svg"
import twitter from "../assets/Twitter.svg"
import "./SocialLinks.scss"

const SocialLinks = () => {
    return (
        <div className="social-links">
            <img
                src={instagram}
                width={24}
                height={24}
            />
            <img
                src={linkedIn}
                width={24}
                height={24}
            />
            <img
                src={facebook}
                width={24}
                height={24}
            />
            <img
                src={twitter}
                width={24}
                height={24}
            />
        </div>
    )
}

export default SocialLinks