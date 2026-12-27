import { Box, Flex, Link, Separator, Text } from "@radix-ui/themes";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const Footer = () => {
  return (
    <Box maxWidth={""}>
      <Separator my="3" size="4" />
      <Flex justify={"between"}>
        <Text size="1">Built with React, Vite, Radix UI and React Router</Text>

        <Box>
          <Link href="https://github.com/Danial-A-99">
            <FaGithub size={20} />
            GitHub
          </Link>
          <Link href="https://www.linkedin.com/in/danial-arif-22804741b/">
            <FaLinkedin size={20} />
            LinkedIn
          </Link>
        </Box>
      </Flex>
    </Box>
  );
};
