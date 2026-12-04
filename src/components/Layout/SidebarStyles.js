import { styled } from '@mui/material/styles';
import MuiDrawer from '@mui/material/Drawer';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';

export const DrawerHeader = styled('div', {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(2, 2.0),
  minHeight: '20px',
  ...theme.mixins.toolbar,
}));

export const drawerWidth = '60px';

export const closedMixin = (theme) => ({
  zIndex: '100',
  marginTop: '46px',
  '&::-webkit-scrollbar': {
    display: 'none',
    width: '8px',
    backgroundColor: '#ccc',
  },
  '&:hover::-webkit-scrollbar': {
    display: 'block',
  },
  '&::-webkit-scrollbar-button': {
    background: '#ccc',
    height: '0',
  },
  '&::-webkit-scrollbar-track': {
    background: '#ccc',
  },
  '&::-webkit-scrollbar-thumb': {
    background: '#aaa',
    borderRadius: '8px',
  },
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  display: 'none',
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(7)} + 1px)`,
    display: 'block',
  },
});

export const Drawer = styled(MuiDrawer)(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  ...closedMixin(theme),
  '& .MuiDrawer-paper': closedMixin(theme),
}));

export const StyledTypography = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'open',
  name: 'StyledListItemButton',
})(({ open }) => ({
  display: open ? 'block' : 'none',
  fontSize: '14px',
}));

export const StyledListItemButton = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== 'activecolor',
})(({ open, activecolor }) => ({
  minHeight: 40,
  display: 'flex',
  justifyContent: open ? 'flex-start' : 'center',
  flexDirection: open ? 'row' : 'column',
  margin: '5px 8px',
  borderRadius: '5px',
  fontSize: '18px',
  padding: open ? '15px' : '3px',

  ...(activecolor && {
    background: `${activecolor} !important`,
    color: '#fff !important',
    boxShadow: '0px 0px 4px rgba(0,0,0,0.3)',
  }),

  '&:hover': {
    boxShadow: '0px 0px 4px rgba(0, 0, 0, 0.45)',
    background: activecolor || '#ffffff',
  },
}));

export const StyledListItemIcon = styled(ListItemIcon, {
  shouldForwardProp: (prop) => prop !== 'open',
  name: 'StyledListItemButton',
})(({ open }) => ({
  minWidth: 0,
  justifyContent: 'center',
  padding: open ? '0px 20px 0px 0px' : '5px 0px 5px 0px',
}));

export const StyledListItemIconMobile = styled(ListItemIcon, {
  name: 'StyledListItemButtonMobile',
})(() => ({
  minWidth: 0,
  justifyContent: 'center',
  padding: '10px 20px 10px 0px',
}));

export const StyledListItemButtonMobile = styled(ListItemButton, {
  name: 'StyledListItemButtonMobile',
})(() => ({
  minHeight: 40,
  padding: '0px 15px 0px 15px',
  justifyContent: 'center',
  margin: '10px',
  borderRadius: '10px',
}));

export const StyledListItem = styled(ListItem, {
  name: 'IconRight',
})(() => ({
  display: 'block',
}));
