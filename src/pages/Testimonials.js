import React, { useEffect } from 'react';
import { Box, Typography, Grid, useTheme, Avatar } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import AOS from 'aos';
import 'aos/dist/aos.css';
import img1 from "../Imag/Testimonials/img1.png";
import img2 from "../Imag/Testimonials/img2.png";
import img3 from "../Imag/Testimonials/img3.png";
import img4 from "../Imag/Testimonials/img4.png";

// Custom Color Theme
const customColors = {
  primary: '#2A5C87',    // Deep Blue
  secondary: '#17B8A6',  // Teal
  accent: '#FF6B6B',     // Coral
  background: '#F8F9FA'   // Light Grey
};

const testimonialsData = [
  {
    img: img1,
    name: "Emily Johnson",
    text: "Dr. John's innovative cardiac care gave my father a new lease on life. His 24/7 availability and precision in treatment are unmatched.",
    rating: 5,
    treatment: "Cardiac Surgery",
  },
  {
    img: img2,
    name: "Michael Brown",
    text: "The best decision was choosing Dr. John for neurology treatment. Cutting-edge techniques resulted in recovery that defied expectations.",
    rating: 4.9,
    treatment: "Neurological Care",
  },
  {
    img: img1,
    name: "Sarah Wilson",
    text: "Minimally invasive techniques transformed my health journey. Attention to detail and post-op care set new standards in medical excellence.",
    rating: 5,
    treatment: "Orthopedic Surgery",
  },
  {
    img: img2,
    name: "David Miller",
    text: "From emergency intervention to rehabilitation - world-class care. Advanced diagnostics caught what others missed. Truly life-saving!",
    rating: 5,
    treatment: "Internal Medicine",
  },
  {
    img: img3,
    name: "Olivia Davis",
    text: "Dr. John's holistic approach to chronic pain management changed everything. Finally found relief after years of struggle. Miracle worker!",
    rating: 4.8,
    treatment: "Pain Management",
  },
  {
    img: img4,
    name: "James Wilson",
    text: "Precision diagnosis and compassionate care. Turned a scary health crisis into manageable treatment plan. Forever grateful!",
    rating: 5,
    treatment: "Oncology Care",
  },
];

const StarRating = ({ rating }) => (
  <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center', mb: 1 }}>
    {[...Array(5)].map((_, index) => (
      <StarIcon
        key={index}
        sx={{
          fontSize: '1.8rem',
          color: index < rating ? customColors.accent : '#E0E0E0',
          transition: 'all 0.3s ease',
        }}
      />
    ))}
  </Box>
);

const Testimonials = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <Box
      id="testimonials"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 3, md: 6 },
        background: `linear-gradient(135deg, ${customColors.background} 0%, #ffffff 100%)`,
        position: 'relative',
        overflow: 'hidden',
        '&:before': {
          content: '""',
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          background: `radial-gradient(${customColors.primary} 10%, transparent 70%)`,
          opacity: 0.08,
        },
      }}
    >
      {/* Floating Elements */}
      <Box sx={{
        position: 'absolute',
        top: '20%',
        left: '5%',
        width: 100,
        height: 100,
        background: `linear-gradient(45deg, ${customColors.secondary}, ${customColors.primary})`,
        borderRadius: '50%',
        opacity: 0.1,
        animation: 'float 6s ease-in-out infinite',
      }} />
      
      <Typography
        variant="h2"
        data-aos="fade-up"
        sx={{
          textAlign: 'center',
          mb: 2,
          fontWeight: 800,
          color: customColors.primary,
          fontSize: { xs: '2.2rem', md: '2.75rem' },
          letterSpacing: '-0.5px',
          textTransform: 'capitalize',
        }}
      >
        Transforming Lives Through Excellence
      </Typography>

      <Typography
        variant="body1"
        data-aos="fade-up"
        data-aos-delay="100"
        sx={{
          textAlign: 'center',
          mb: 6,
          color: customColors.primary,
          fontSize: { xs: '1rem', md: '1.1rem' },
          maxWidth: 800,
          mx: 'auto',
          lineHeight: 1.7,
          px: 2,
          opacity: 0.9,
        }}
      >
        Discover how Dr. John's expertise has created remarkable healthcare outcomes
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {testimonialsData.map((testimonial, index) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 150}
            sx={{ display: 'flex', justifyContent: 'center' }}
          >
            <Box
              sx={{
                width: 320,
                minHeight: 320,
                bgcolor: 'white',
                borderRadius: 4,
                p: 3,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                boxShadow: `0 15px 30px ${customColors.primary}10`,
                '&:hover': {
                  transform: 'translateY(-10px)',
                  boxShadow: `0 25px 50px ${customColors.primary}20`,
                  '&:before': {
                    transform: 'scale(1.5) rotate(45deg)',
                  },
                },
                '&:before': {
                  content: '""',
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background: `linear-gradient(45deg, 
                    ${customColors.primary} 0%, 
                    ${customColors.secondary} 100%)`,
                  opacity: 0.05,
                  transition: 'all 0.8s ease',
                },
              }}
            >
              <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <Avatar
                  src={testimonial.img}
                  alt={testimonial.name}
                  sx={{
                    width: 100,
                    height: 100,
                    mx: 'auto',
                    mb: 2,
                    border: `3px solid ${customColors.secondary}`,
                    boxShadow: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.1)',
                    }
                  }}
                />

                <StarRating rating={testimonial.rating} />

                <Typography
                  variant="h6"
                  sx={{
                    mb: 1,
                    fontWeight: 700,
                    color: customColors.primary,
                    fontSize: '1.2rem',
                  }}
                >
                  {testimonial.name}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    mb: 2,
                    color: customColors.secondary,
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  {testimonial.treatment}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontStyle: 'italic',
                    color: customColors.primary,
                    lineHeight: 1.6,
                    fontSize: '0.95rem',
                    position: 'relative',
                    '&:before, &:after': {
                      content: '""',
                      position: 'absolute',
                      width: 30,
                      height: 30,
                      background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23${customColors.secondary.slice(1)}'%3E%3Cpath d='M10 7L8 11H11V17H5V11L7 7H10M18 7L16 11H19V17H13V11L15 7H18Z'/%3E%3C/svg%3E")`,
                      opacity: 0.2,
                    },
                    '&:before': {
                      top: -15,
                      left: -10,
                    },
                    '&:after': {
                      bottom: -15,
                      right: -10,
                      transform: 'rotate(180deg)',
                    }
                  }}
                >
                  {testimonial.text}
                </Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>
    </Box>
  );
};

export default Testimonials;