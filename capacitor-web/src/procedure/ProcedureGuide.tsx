import type {ReactNode} from 'react';
import type {ApplicationDraftRepository} from '../application/repository';
import {SchedulerWorkspace,type ApplicationTarget} from '../scheduler/SchedulerWorkspace';

/** Native workspace replaces the iframe; legacy guides remain reference assets. */
export function ProcedureGuide({language,ownerScope='guest',onBack,headerAccessory,repository,onOpenApplication}:{language:string;ownerScope?:string;onBack:()=>void;headerAccessory?:ReactNode;repository?:ApplicationDraftRepository;onOpenApplication?:(target?:ApplicationTarget)=>void}){
 return <SchedulerWorkspace language={language} ownerScope={ownerScope} headerAccessory={headerAccessory} repository={repository} onOpenApplication={onOpenApplication??(()=>onBack())}/>;
}
