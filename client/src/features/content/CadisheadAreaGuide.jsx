import AreaGuide from './AreaGuide';
import image from '../../shared/assets/area_cadishead_park.jpg';

export default function CadisheadAreaGuide() {
  return <AreaGuide
    area="Cadishead"
    image={image}
    intro="Explore Liverpool Road and stop at Cadishead Park between viewings. If you commute by rail, try the journey from the property to nearby Irlam station at your usual travel time."
    park="Visit Cadishead Park on Liverpool Road for outdoor play and recreation. For another green space, try Cadishead Recreation Ground on Lord's Street."
    parkUrl="https://www.salford.gov.uk/cadishead-park"
    parkLink="Cadishead Park facilities"
  />;
}
