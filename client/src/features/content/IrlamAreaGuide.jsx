import AreaGuide from './AreaGuide';
import image from '../../shared/assets/area_irlam_canal.jpg';

export default function IrlamAreaGuide() {
  return <AreaGuide
    area="Irlam"
    image={image}
    intro="Start your visit at Irlam station on Station Road. From there, explore Liverpool Road and Princes Park to see how the neighbourhood fits your daily routine."
    park="Find Princes Park on Liverpool Road, beside Irlam and Cadishead Leisure Centre."
    parkUrl="https://www.salford.gov.uk/princesparkirlam"
    parkLink="Princes Park facilities and parking"
  />;
}
