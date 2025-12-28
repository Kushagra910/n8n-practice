import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, type NodeChange, type EdgeChange } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { TriggerSheet } from './TriggerSheet';
 
export type TriggerType = "trigger" | "action";
export type NodeKind = "price-trigger" | "timer-trigger" | "hyperliquid" |"backpack" | "lighter";
//details of timer, eg- 1min ,5mins etc.
export type NodeMetadata = any;



interface NodeType {
  id : string,
  position : {x : number, y : number} ,
  data  : {
    type: TriggerType,
    kind : NodeKind , 
    metadata : NodeMetadata
  }
}

interface EdgeType {
  id:string,
  source : string,
  target : string
}
// const initialNodes = [
//   { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Node 1' } },
//   { id: 'n2', position: { x: 0, y: 100 }, data: { label: 'Node 2' } },
// ];
// const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }];
 
export default function CreateWorkflow() {
  const [nodes, setNodes] = useState<NodeType[]>([]);
  const [edges, setEdges] = useState<EdgeType[]>([]);
 
  const onNodesChange = useCallback(
    (changes: NodeChange<NodeType>[]) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange<EdgeType>[]) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params: any) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );
 
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      {
        !nodes.length && <TriggerSheet onSelect={(kind , metadata)=> {
          setNodes([...nodes, {
            id: Math.random().toString(),
            data : {
              type : "trigger",
              kind,
              metadata
            } , 
            position : {x:0 , y : 0} 
          }])
        }} />
      }
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      />
    </div>
  );
}