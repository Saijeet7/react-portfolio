import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import profileImage from "@/assets/images/portfolio.webp";
import { profile } from "@/content";
import { socialLinks } from "@/constants";
import {
  CardAddress,
  CardDescription,
  CardIconLink,
  CardIconWrap,
  CardLink,
  CardMedia,
  CardTitle,
  CardTopWrap,
  CardWrapper,
  ContactButton,
  ContactButtonWrap,
} from "./ProfileCard.styles";

const iconMap = {
  twitter: faTwitter,
  instagram: faInstagram,
  linkedin: faLinkedin,
  github: faGithub,
} as const;

export const ProfileCard = () => (
  <CardWrapper aria-label="Profile">
    <CardTopWrap>
      <CardTitle>{profile.firstName}</CardTitle>
      <p>{profile.role}</p>
    </CardTopWrap>

    <CardMedia>
      <img
        src={profileImage}
        alt={`${profile.fullName} professional portrait`}
        width={290}
        height={232}
        fetchPriority="high"
      />
    </CardMedia>

    <CardDescription>
      <CardLink href={`mailto:${profile.email}`}>{profile.email}</CardLink>
      <CardAddress>{profile.location}</CardAddress>
    </CardDescription>

    <CardIconWrap>
      {socialLinks.map((link) => (
        <CardIconLink
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
        >
          <FontAwesomeIcon icon={iconMap[link.icon]} className="icon" />
        </CardIconLink>
      ))}
    </CardIconWrap>

    <ContactButtonWrap>
      <ContactButton to="/contact">
        <FontAwesomeIcon icon={faPaperPlane} className="icon" />
        <span>Contact Me</span>
      </ContactButton>
    </ContactButtonWrap>
  </CardWrapper>
);
