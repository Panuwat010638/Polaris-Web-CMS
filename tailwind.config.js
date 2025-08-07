import tailwindcssAnimate from 'tailwindcss-animate'
import typography from '@tailwindcss/typography'
import { heroui } from '@heroui/react'

/** @type {import('tailwindcss').Config} */

const config = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
    './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: ['class'],
  plugins: [
    tailwindcssAnimate,
    typography,
    heroui({
      themes: {
        light: {
          layout: {
            hoverOpacity: 1,
          },
        },
        dark: {
          layout: {
            hoverOpacity: 0.9,
          },
        },
      },
    }),
    tailwindcssAnimate,
    require('tailwindcss-animate'),
  ],
  prefix: '',

  theme: {
  	container: {
  		center: true,
  		padding: {
  			'2xl': '2rem',
  			DEFAULT: '1rem',
  			lg: '2rem',
  			md: '2rem',
  			sm: '1rem',
  			xl: '2rem'
  		},
  		screens: {
  			'2xl': '86rem',
  			lg: '64rem',
  			md: '48rem',
  			sm: '40rem',
  			xl: '80rem'
  		}
  	},
  	extend: {
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			blob: 'blob 5s infinite',
  			infinitescroll: 'infinitescroll 25s linear infinite',
  			'spin-slow': 'spin 10s linear infinite'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			background: 'hsl(var(--background))',
  			border: 'hsl(var(--border))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			foreground: 'hsl(var(--foreground))',
  			input: 'hsl(var(--input))',
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				'dark-red': '#991C0B',
  				'default-red': '#B80127',
  				'light-red': '#F35856',
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			ring: 'hsl(var(--ring))',
  			secondary: {
  				black: '#000000',
  				'dark-gray': '#8D8D8D',
  				'linear-gray': '#DCDCDC',
  				'default-gray': '#D6D6D6',
  				'light-gray': '#F5F5F5',
  				white: '#FCFCFC',
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			success: 'hsl(var(--success))',
  			error: 'hsl(var(--error))',
  			warning: 'hsl(var(--warning))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		fontFamily: {
  			montserrat: [
  				'var(--font-montserrat)'
  			],
			manrope: [
  				'var(--font-manrope)'
  			],
			instrument: [
  				'var(--font-instrument)'
  			],
  	
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			infinitescroll: {
  				from: {
  					transform: 'translateX(0)'
  				},
  				to: {
  					transform: 'translateX(-100%)'
  				}
  			},
  			blob: {
  				'0%': {
  					transform: 'translate(0px, 0px)'
  				},
  				'33%': {
  					transform: 'translate(30px, -50px) '
  				},
  				'66%': {
  					transform: 'translate(-20px, 20px) '
  				},
  				'100%': {
  					transform: 'tranlate(0px, 0px)'
  				}
  			}
  		},
  		typography: {
  			DEFAULT: {
  				css: {
  					h1: {
  						fontSize: '28px',
  						lineHeight: '150%',
  						fontWeight: '600',
  						marginTop: '0px',
  						marginBottom: '16px'
  					},
  					h2: {
  						fontSize: '20px',
  						lineHeight: '125%',
  						fontWeight: '500',
  						marginBottom: '16px',
  						marginTop: '0px',
  						scrollMarginTop: '90px'
  					},
  					h3: {
  						fontSize: '16px',
  						lineHeight: '125%',
  						fontWeight: '500',
  						marginTop: '0px',
  						marginBottom: '16px',
  						scrollMarginTop: '100px'
  					},
  					h4: {
  						fontSize: '16px',
  						lineHeight: '125%',
  						marginTop: '0px',
  						fontWeight: '500',
  						marginBottom: '16px',
  						scrollMarginTop: '100px'
  					},
  					h5: {
  						fontSize: '16px',
  						lineHeight: '125%',
  						fontWeight: '500',
  						marginTop: '0px',
  						marginBottom: '16px',
  						scrollMarginTop: '100px'
  					},
  					p: {
  						fontSize: '18px',
  						lineHeight: '150%',
  						fontWeight: '400',
  						marginBottom: '16px',
  						color: '#5A5A5A',
  						fontFamily: 'var(--font-noto`)'
  					},
  					strong: {
  						fontWeight: '600',
  						color: 'inherit'
  					},
  					a: {
  						fontSize: '1.125rem',
  						color: '#FB602F',
  						fontWeight: '400',
  						letterSpacing: '0.02em',
  						transition: 'all 500ms',
  						'&:hover': {
  							textDecoration: 'underline'
  						}
  					},
  					ul: {
  						fontSize: '16px',
  						lineHeight: '150%',
  						fontWeight: '400',
  						marginBottom: '8px',
  						letterSpacing: '0.02em'
  					},
  					ol: {
  						marginLeft: '22px',
  						fontSize: '18px',
  						lineHeight: '150%',
  						fontWeight: '400',
  						marginBottom: '8px',
  						letterSpacing: '0.02em'
  					}
  				}
  			}
  		}
  	},
  	screens: {
  		xs: '390px',
  		ss: '480px',
  		sm: '640px',
  		md: '768px',
  		lg: '1024px',
  		xl: '1280px',
  		'2xl': '1376px',
		'3xl': '1440px'
  	}
  },
}

export default config
