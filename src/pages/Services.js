import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  useTheme, 
  Modal, 
  IconButton, 
  List, 
  ListItem, 
  ListItemIcon,
  ListItemText,
  useMediaQuery 
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Import your service images (replace with your actual image paths)
import img1 from "../Imag/Services/img1.png"; // Kidney
import img2 from "../Imag/Services/img2.png"; // Thoracic
import img3 from "../Imag/Services/img3.png"; // Liver
import img4 from "../Imag/Services/img4.png"; // Surgery
import img5 from "../Imag/Services/img5.png"; // Emergency
import img6 from "../Imag/Services/img6.png"; // Stomach
const servicesData = [
  { 
    img: img1, 
    title: "Kidney Care", 
    description: "Our comprehensive renal health solutions range from preventive care to advanced transplantation services, utilizing cutting-edge technology for optimal patient outcomes.",
    keyFeatures: [
      "Advanced dialysis options including home dialysis",
      "Complete transplant evaluation and post-op care",
      "Chronic kidney disease management programs",
      "Minimally invasive diagnostic procedures",
      "24/7 specialist support and emergency care",
      "Personalized nutrition and lifestyle counseling"
    ]
  },
  { 
    img: img2, 
    title: "Thoracic Care", 
    description: "Specialized respiratory care for conditions ranging from asthma to complex lung diseases, delivered by our team of pulmonary specialists.",
    keyFeatures: [
      "Advanced pulmonary function testing",
      "Interventional bronchoscopy services",
      "Lung cancer screening and treatment",
      "COPD management programs",
      "Sleep disorder diagnostics",
      "Minimally invasive thoracic surgery"
    ]
  },
  { 
    img: img3, 
    title: "Liver Health", 
    description: "Comprehensive hepatology services offering diagnosis, treatment and management of acute and chronic liver conditions.",
    keyFeatures: [
      "Non-invasive liver disease assessment",
      "Hepatitis B and C treatment programs",
      "Fatty liver disease management",
      "Liver transplant evaluation",
      "Portal hypertension management",
      "State-of-the-art imaging diagnostics"
    ]
  },
  { 
    img: img4, 
    title: "Surgical Services", 
    description: "Advanced surgical solutions across multiple specialties with a focus on minimally invasive techniques for faster recovery.",
    keyFeatures: [
      "Robotic-assisted surgery options",
      "Same-day surgery programs",
      "Specialized surgical oncology",
      "Advanced laparoscopic techniques",
      "Comprehensive pre-op assessments",
      "Personalized recovery plans"
    ]
  },
  { 
    img: img5, 
    title: "Emergency Care", 
    description: "24/7 emergency services staffed by board-certified emergency physicians with immediate access to all hospital specialties.",
    keyFeatures: [
      "Level II Trauma Center certified",
      "Pediatric emergency specialists",
      "Cardiac and stroke emergency care",
      "Fast-track minor injury treatment",
      "In-house imaging and lab services",
      "Direct admission pathways"
    ]
  },
  { 
    img: img6, 
    title: "Gastrointestinal Care", 
    description: "Complete digestive health services from screening to advanced therapeutic procedures for all GI conditions.",
    keyFeatures: [
      "Advanced endoscopic procedures",
      "IBD (Crohn's & Colitis) Center",
      "Motility disorder diagnostics",
      "Therapeutic ERCP services",
      "Colon cancer screening programs",
      "Nutritional support services"
    ]
  }
];

const Services = ({ id }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      mirror: false,
    });
  }, []);

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: isMobile ? '90%' : '80%',
    maxWidth: 1000,
    bgcolor: 'background.paper',
    borderRadius: 4,
    boxShadow: 24,
    p: isMobile ? 2 : 4,
    maxHeight: '90vh',
    overflowY: 'auto',
  };

  return (
    <Box 
      id={id} 
      sx={{ 
        padding: { xs: 4, md: 8 },
        background: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${theme.palette.grey[100]} 100%)`,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          right: 0,
          width: '40%',
          height: '100%',
          background: `linear-gradient(45deg, ${theme.palette.secondary.light} 0%, transparent 100%)`,
          opacity: 0.1,
          zIndex: 0
        }
      }}
    >
      {/* Section Heading */}
      <Box position="relative" zIndex={1}>
        <Typography 
          variant="h2" 
          sx={{
            color: theme.palette.primary.main,
            textAlign: 'center',
            mb: 2,
            fontWeight: 800,
            fontSize: { xs: '2rem', md: '2.75rem' },
            letterSpacing: '-0.5px',
          }}
          data-aos="fade-down"
        >
          Our Specialized Services
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            color: theme.palette.text.secondary,
            textAlign: 'center',
            maxWidth: 700,
            mx: 'auto',
            mb: 6,
            fontSize: { xs: '1rem', md: '1.1rem' },
            lineHeight: 1.6
          }}
          data-aos="fade-down"
          data-aos-delay="100"
        >
          Comprehensive healthcare services delivered with cutting-edge technology and compassionate care
        </Typography>
      </Box>

      {/* Services Grid */}
      <Grid 
        container 
        spacing={{ xs: 3, md: 4 }} 
        justifyContent="center"
        position="relative"
        zIndex={1}
      >
        {servicesData.map((service, index) => (
          <Grid 
            item 
            xs={12} 
            sm={6} 
            md={4} 
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 50}
            sx={{ display: 'flex', justifyContent: 'center' }}
          >
            <Box
              onClick={() => setSelectedService(index)}
              sx={{
                width: '100%',
                maxWidth: 400,
                bgcolor: 'background.paper',
                borderRadius: 4,
                p: 3,
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: theme.shadows[4],
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: theme.shadows[8],
                  '& .service-icon': {
                    transform: 'scale(1.15)',
                    bgcolor: theme.palette.primary.light
                  },
                  '&::after': {
                    opacity: 1
                  }
                },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: 4,
                  bgcolor: theme.palette.secondary.main,
                  opacity: 0,
                  transition: 'opacity 0.3s ease'
                }
              }}
            >
              <Box
                className="service-icon"
                sx={{
                  width: 100,
                  height: 100,
                  bgcolor: theme.palette.secondary.light,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                  transition: 'all 0.3s ease',
                  boxShadow: theme.shadows[2]
                }}
              >
                <img 
                  src={service.img} 
                  alt={service.title} 
                  style={{ 
                    width: '60%', 
                    height: '60%', 
                    objectFit: 'contain',
                    filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.1))'
                  }} 
                />
              </Box>
              
              <Typography 
                variant="h5" 
                sx={{ 
                  textAlign: 'center', 
                  mb: 2, 
                  fontWeight: 700,
                  color: theme.palette.primary.dark,
                  minHeight: { xs: 'auto', sm: '64px' },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {service.title}
              </Typography>
              
              <Typography 
                variant="body1" 
                sx={{ 
                  textAlign: 'center', 
                  color: theme.palette.text.secondary,
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  minHeight: { xs: 'auto', sm: '72px' },
                  mb: 2
                }}
              >
                {service.description}
              </Typography>
              
              <Typography
                variant="button"
                sx={{
                  display: 'block',
                  textAlign: 'center',
                  color: theme.palette.primary.main,
                  fontWeight: 600,
                  mt: 'auto'
                }}
              >
                Learn More →
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      {/* Service Modal */}
      <Modal
        open={selectedService !== null}
        onClose={() => setSelectedService(null)}
        aria-labelledby="service-modal"
        aria-describedby="service-details"
        sx={{ backdropFilter: 'blur(4px)' }}
      >
        <Box sx={modalStyle}>
          <IconButton
            onClick={() => setSelectedService(null)}
            sx={{ 
              position: 'absolute', 
              right: 16, 
              top: 16,
              color: theme.palette.text.secondary,
              bgcolor: 'background.paper',
              '&:hover': {
                bgcolor: 'grey.100'
              }
            }}
          >
            <CloseIcon fontSize="large" />
          </IconButton>

          {selectedService !== null && (
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Box
                  sx={{
                    borderRadius: 3,
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: theme.palette.grey[100],
                    p: 2
                  }}
                >
                  <img
                    src={servicesData[selectedService].img}
                    alt={servicesData[selectedService].title}
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxHeight: 400,
                      objectFit: 'contain'
                    }}
                  />
                </Box>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Typography 
                  variant="h3" 
                  sx={{ 
                    mb: 3, 
                    fontWeight: 700,
                    color: theme.palette.primary.main,
                    fontSize: { xs: '1.75rem', md: '2rem' }
                  }}
                >
                  {servicesData[selectedService].title}
                </Typography>
                
                <Typography 
                  variant="body1" 
                  sx={{ 
                    mb: 4, 
                    fontSize: '1.1rem',
                    lineHeight: 1.7,
                    color: theme.palette.text.primary
                  }}
                >
                  {servicesData[selectedService].description}
                </Typography>
                
                <Box
                  sx={{
                    bgcolor: theme.palette.secondary.light,
                    borderRadius: 2,
                    p: 3,
                    mb: 4
                  }}
                >
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      mb: 2, 
                      fontWeight: 600,
                      color: theme.palette.secondary.dark,
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <CheckCircleIcon sx={{ mr: 1 }} />
                    Key Features & Services
                  </Typography>
                  
                  <List disablePadding>
                    {servicesData[selectedService].keyFeatures.map((feature, index) => (
                      <ListItem key={index} disableGutters sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <CheckCircleIcon color="primary" fontSize="small" />
                        </ListItemIcon>
                        <ListItemText 
                          primary={feature} 
                          primaryTypographyProps={{ 
                            variant: 'body1',
                            sx: { fontWeight: 500 } 
                          }} 
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Grid>
            </Grid>
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default Services;