import { ArrowLeft } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router';
import { getDemoCatalogItem } from '../data/demoCatalog.js';
import ShoppingCartDemo from './ShoppingCartDemo.jsx';

const demoComponents = {
  'shopping-cart': ShoppingCartDemo,
};

export default function DemoPage() {
  const { demoId } = useParams();
  const item = getDemoCatalogItem(demoId);
  const DemoView = item?.slug ? demoComponents[item.slug] : null;

  if (!item || item.status !== 'live' || !DemoView) {
    return <Navigate to="/demo" replace />;
  }

  return (
    <>
      <p className="demo-back-row">
        <Link className="text-link" to="/demo"><ArrowLeft size={16} /> All demos</Link>
      </p>
      <DemoView />
    </>
  );
}