import { Flex, Link, Separator, Text } from "@radix-ui/themes";
import { FaGithub } from "react-icons/fa";

export const Footer = () => {
  return (
    <>
      <Separator my="3" size="4" />
      <Flex direction="row" gapX="8">
        <Text size="1">Built with React, Vite, Radix UI and React Router</Text>
        <Link href="https://github.com/Danial-A-99">
          <FaGithub size={20} />
          GitHub
        </Link>
      </Flex>
    </>
  );
};
