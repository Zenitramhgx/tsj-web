import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import { useNavigate, useLocation } from 'react-router-dom';
import './index.css';

export default function UnidadAcademicaCard({ unidadInfo, redirectTo }) {
  const navigate = useNavigate();
  const location = useLocation();

  const toSlug = (str) =>
    str
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-');

  const handleRedirect = () => {
    if (!unidadInfo?.name) return;

    if (location.pathname === '/unidadesAcademicas') return;

    const basePath =
      redirectTo === 'investigacion'
        ? '/investigacion'
        : '/unidadesAcademicas';

    const slug = toSlug(unidadInfo.name);
    navigate(`${basePath}/${slug}`);
  };

  return (
    <Card
      id="CardUnidad"
      onClick={handleRedirect}
      sx={{
        minWidth: 250,
        maxWidth: 300,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: location.pathname === '/unidadesAcademicas' ? 'default' : 'pointer',
        transition: 'transform 0.3s ease',
        '&:hover': {
          transform:
            location.pathname === '/unidadesAcademicas' ? 'none' : 'scale(1.03)',
        },
      }}
    >
      <CardMedia
        component="img"
        height="194"
        image={unidadInfo.image}
        alt="unidad academica photo"
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <div className="unidadCardInfoContainer">
          <h2>{unidadInfo.name}</h2>
          <p>{unidadInfo.address}</p>
          <p>{unidadInfo.email}</p>
          <p>{unidadInfo.phone}</p>
        </div>
      </CardContent>
    </Card>
  );
}
