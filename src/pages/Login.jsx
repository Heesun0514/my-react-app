import React from 'react';
import { Button, TextField, Card, Typography, Box } from '@mui/material';

const Login = () => {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
      <Card sx={{ p: 4, width: 400 }}>
        <Typography variant="h5" gutterBottom align="center">
          Hospital Login
        </Typography>
        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          margin="normal"
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="outlined"
          margin="normal"
        />
        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
        >
          Login
        </Button>
      </Card>
    </Box>
  );
};

export default Login;