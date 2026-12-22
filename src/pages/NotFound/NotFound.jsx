import { Link } from 'react-router';
import PageHero from '../../components/common/PageHero.jsx';
import { ArrowRight } from '../../assets/icons/icons.jsx';
export default function NotFound() {
  return (<><PageHero eyebrow="404" title="Page Not Found" sub="The page you are looking for does not exist or has moved." />
    <div className="pb-20 text-center"><Link to="/" className="btn-primary">Back to Home <ArrowRight size={15} /></Link></div></>);
}
