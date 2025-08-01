import React from 'react';
import { Box, Card, Typography, Button } from '@mui/material';

import { TabTitle } from '../../../utils/generalFunction';
import CompanySearch from '../../components/defaults/CompanySearch';
import Companies from '../../../components/Companies';

const companies = null;

const CompanyPage = () => {
  TabTitle('Kết quả tìm kiếm nhà tuyển dụng')

  if (!companies) {
    return (
      <div style={{textAlign:'center',margin:'2rem'}}>
        <Button variant="contained" color="primary" onClick={()=>window.location.href='/'}>Quay lại trang chủ</Button>
      </div>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Khám Phá Văn Hóa Công ty
        </Typography>
        <Typography>
          Tìm hiểu văn hóa công ty và chọn cho bạn nơi làm việc phù hợp nhất
        </Typography>
      </Box>
      <Box sx={{ mt: 4 }}>
        <CompanySearch />
      </Box>
      <Box sx={{ mt: 4 }}>
        <Card sx={{ px: { xs: 1, sm: 1, md: 2, lg: 4, xl: 4 }  }} variant="outlined">
          {/* Start: companies */}
          <Companies />
          {(companies || companies.length === 0) && <div style={{textAlign:'center',margin:'2rem',color:'#888'}}>Chưa có dữ liệu</div>}
          {/* End: companies */}

        </Card>
      </Box>
    </Box>
  );
};

export default CompanyPage;
