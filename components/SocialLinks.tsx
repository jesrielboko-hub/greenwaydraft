import {Facebook,Instagram,Linkedin,Youtube} from 'lucide-react';

export const socials=[
  {name:'YouTube',href:'https://youtube.com/@GreenwaysAthleticFieldServices',Icon:Youtube},
  {name:'Facebook',href:'https://facebook.com/greenwayafs',Icon:Facebook},
  {name:'Instagram',href:'https://instagram.com/greenway_athletic_field_svcs_',Icon:Instagram},
  {name:'LinkedIn',href:'https://www.linkedin.com/company/greenway-athletic-field-services/',Icon:Linkedin}
];

export default function SocialLinks({className='social-links'}:{className?:string}){
  return <div className={className}>{socials.map(({name,href,Icon})=><a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Greenway on ${name}`} title={name}><Icon size={18} aria-hidden="true"/></a>)}</div>
}
