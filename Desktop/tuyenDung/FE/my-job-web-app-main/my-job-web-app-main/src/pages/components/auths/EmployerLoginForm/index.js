import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Box, Button, Stack } from '@mui/material';

import TextFieldCustom from '../../../../components/controls/TextFieldCustom';
import PasswordTextFieldCustom from '../../../../components/controls/PasswordTextFieldCustom';
import authService from '../../../../services/authService';

const EmployerLoginForm = ({ onLogin }) => {
  const schema = yup.object().shape({
    email: yup
      .string()
      .required('Email là bắt buộc!')
      .email('Email không đúng định dạng'),
    password: yup.string().required('Mật khẩu là bắt buộc!'), // Bỏ hết các ràng buộc khác
  });

  const { control, handleSubmit: rhfHandleSubmit } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: yupResolver(schema),
  });
  const [loading, setLoading] = React.useState(false);

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      const res = await authService.getToken(values.email, values.password, 'employer');
      localStorage.setItem('demo_user', JSON.stringify(res.user));
      if (onLogin) onLogin(res.user);
    } catch (err) {
      // ... xử lý lỗi như cũ ...
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={rhfHandleSubmit(onSubmit)}>
      <Stack spacing={1.5} sx={{ mb: 2 }}>
        <TextFieldCustom
          name="email"
          control={control}
          title="Email"
          placeholder="Nhập email"
          showRequired={true}
        />
        <PasswordTextFieldCustom
          name="password"
          control={control}
          title="Mật khẩu"
          placeholder="Nhập mật khẩu"
          showRequired={true}
        />
      </Stack>
      <Button fullWidth variant="contained" sx={{ mt: 3, mb: 2 }} type="submit">
        Đăng nhập
      </Button>
    </Box>
  );
};

export default EmployerLoginForm;
