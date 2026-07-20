import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: "@morycoulibaly",
    icon: Icons.gitHub,
    link: "https://github.com/morycoulibaly",
  },
  {
    name: "LinkedIn",
    username: "Fanzégué Mory Coulibaly",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/fanzegue-mory-coulibaly",
  },
  {
    name: "Email",
    username: "mory.coulibaly@epitech.eu",
    icon: Icons.gmail,
    link: "mailto:mory.coulibaly@epitech.eu",
  },
];
