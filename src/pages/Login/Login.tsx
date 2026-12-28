import { Logo } from "@/components/Logo";
import { useLogin } from "@/pages/Login/useLogin";
import { TextInput } from "@/components/TextInput";
import { FullScreenContainer } from "@/layouts/FullScreenContainer";
import { Box, Button, CircularProgress, Stack } from "@mui/material";
import { Footer } from "./Footer";

export const Login = () => {
  const {
    credentials,
    onCredentialsChange,
    onLogin,
    isLoading,
    isDisabled,
    isError,
  } = useLogin();

  return (
    <FullScreenContainer>
      <Stack
        component="form"
        sx={{
          alignItems: "start",
          gap: 3,
          width: "100%",
          maxWidth: 500,
        }}
        onSubmit={onLogin}
      >
        <Box m="auto" textAlign="center">
          <Logo size={50} showSubTitle />
        </Box>
        <TextInput
          label="Username"
          placeholder="Your username or email"
          value={credentials.username}
          onChange={(value) => onCredentialsChange("username", value)}
          required
          isError={isError}
        />
        <TextInput
          label="Password"
          placeholder="Your password"
          value={credentials.password}
          onChange={(value) => onCredentialsChange("password", value)}
          required
          type="password"
          isError={isError}
        />
        <Button
          variant="contained"
          fullWidth
          type="submit"
          disabled={isDisabled}
        >
          {isLoading ? <CircularProgress size={24} /> : "Sign In"}
        </Button>
      </Stack>
      <Footer />
    </FullScreenContainer>
  );
};
