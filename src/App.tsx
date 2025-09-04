import React, { useState, DragEvent } from 'react';

// Define the payload structure
interface PayloadComponent {
  id: string;
  type: 'string' | 'number' | 'boolean' | 'object' | 'array' | 'uuid' | 'deviceModel' | 'devicePlatform' | 'deviceVersion' | 'deviceUseragent' | 'publicKey' | 'privateKey';
  key: string;
  value?: any;
  children?: PayloadComponent[];
}

// Functions to generate dynamic values
const getUUID = () => crypto.randomUUID();
const getDeviceModel = () => "iPhone 15 Pro";
const getDevicePlatform = () => "iOS";
const getDeviceVersion = () => "17.4.1";
const getDeviceUseragent = () => "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4.1 Mobile/15E148 Safari/604.1";
const getPublicKey = () => "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAyYt7Xv+c...[static value]...lCg2bVlYt3Z3B4S+QIDAQAB";
const getPrivateKey = () => "MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDA...[static value]...S+QIDAQAB";

const App: React.FC = () => {
  const [payload, setPayload] = useState<PayloadComponent[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<PayloadComponent | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const showMessageBox = (message: string) => {
    setModalMessage(message);
    setShowModal(true);
  };

  const handleDragStart = (e: DragEvent<HTMLDivElement>, type: PayloadComponent['type']) => {
    e.dataTransfer.setData("componentType", type);
    e.dataTransfer.effectAllowed = "copy";
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, parent?: PayloadComponent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData("componentType") as PayloadComponent['type'];
    if (!type) return;

    // Stop event bubbling to prevent dropping on both parent and main canvas
    if (parent) {
      e.stopPropagation();
    }

    const newComponent: PayloadComponent = {
      id: crypto.randomUUID(),
      type: type,
      key: "new_key",
      value: undefined,
      ...(type === 'object' || type === 'array' ? { children: [] } : {})
    };

    let newPayload = [...payload];
    if (parent) {
      const findParentAndAddChild = (nodes: PayloadComponent[]): boolean => {
        for (let i = 0; i < nodes.length; i++) {
          if (nodes[i].id === parent.id) {
            nodes[i].children = [...(nodes[i].children || []), newComponent];
            return true;
          }
           if (Array.isArray(nodes[i].children) && nodes[i].children && findParentAndAddChild(nodes[i].children as PayloadComponent[])) {
            return true;
          }
        }
        return false;
      };
      findParentAndAddChild(newPayload);
    } else {
      newPayload = [...newPayload, newComponent];
    }
    setPayload(newPayload);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const handleSelectComponent = (component: PayloadComponent) => {
    setSelectedComponent(component);
  };

  const handleUpdateComponent = (updates: Partial<PayloadComponent>) => {
    if (!selectedComponent) return;

    const newPayload = updateComponentInPayload(payload, selectedComponent.id, updates);
    setPayload(newPayload);
    setSelectedComponent(prev => prev ? { ...prev, ...updates } : null);
  };

  const updateComponentInPayload = (nodes: PayloadComponent[], id: string, updates: Partial<PayloadComponent>): PayloadComponent[] => {
    return nodes.map(node => {
      if (node.id === id) {
        return { ...node, ...updates };
      }
      if (node.children) {
        return { ...node, children: updateComponentInPayload(node.children, id, updates) };
      }
      return node;
    });
  };

  const handleDeleteComponent = (id: string) => {
    const newPayload = removeComponentFromPayload(payload, id);
    setPayload(newPayload);
    setSelectedComponent(null);
  };

  const removeComponentFromPayload = (nodes: PayloadComponent[], idToRemove: string): PayloadComponent[] => {
    return nodes.filter(node => node.id !== idToRemove)
      .map(node => {
        if (node.children) {
          return { ...node, children: removeComponentFromPayload(node.children, idToRemove) };
        }
        return node;
      });
  };

  const renderComponent = (component: PayloadComponent) => {
    const isSelected = selectedComponent?.id === component.id;
    const isContainer = component.type === 'object' || component.type === 'array';
    const itemClasses = `p-2 my-2 rounded-lg cursor-pointer transition-colors duration-200 
      ${isSelected ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}
      ${isContainer ? 'border-2 border-dashed border-gray-300' : 'shadow-sm'}
    `;

    let displayValue = '';
    switch (component.type) {
        case 'object':
            displayValue = '{...}';
            break;
        case 'array':
            displayValue = '[...]';
            break;
        case 'uuid':
            displayValue = 'dynamic:UUID';
            break;
        case 'deviceModel':
            displayValue = 'dynamic:Device Model';
            break;
        case 'devicePlatform':
            displayValue = 'dynamic:Device Platform';
            break;
        case 'deviceVersion':
            displayValue = 'dynamic:Device Version';
            break;
        case 'deviceUseragent':
            displayValue = 'dynamic:Device User-Agent';
            break;
        case 'publicKey':
            displayValue = 'dynamic:Public Key';
            break;
        case 'privateKey':
            displayValue = 'dynamic:Private Key';
            break;
        default:
            displayValue = JSON.stringify(component.value);
            break;
    }

    return (
      <div
        key={component.id}
        className={itemClasses}
        onClick={(e) => { e.stopPropagation(); handleSelectComponent(component); }}
        onDrop={(e) => isContainer && handleDrop(e, component)}
        onDragOver={(e) => isContainer && handleDragOver(e)}
      >
        <div className="flex justify-between items-center">
          <span className="font-bold">{component.key}:</span>
          <span className={`italic text-green-300`}>{displayValue}</span>
          <button
            onClick={(e) => { e.stopPropagation(); handleDeleteComponent(component.id); }}
            className="text-white bg-red-500 rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors"
          >
            &times;
          </button>
        </div>
        {isContainer && component.children && (
          <div className="ml-4 border-l-2 pl-4 border-gray-300">
            {component.children.map(renderComponent)}
          </div>
        )}
      </div>
    );
  };

  const generateFinalPayload = () => {
    const processPayload = (nodes: PayloadComponent[]): any => {
      let result: any = {};
      nodes.forEach(node => {
        let value = node.value;
        if (node.type === 'object' && node.children) {
          value = processPayload(node.children);
        } else if (node.type === 'array' && node.children) {
          value = node.children.map(child => {
            if (child.type === 'object' && child.children) {
              return processPayload(child.children);
            }
            switch (child.type) {
                case 'uuid': return getUUID();
                case 'deviceModel': return getDeviceModel();
                case 'devicePlatform': return getDevicePlatform();
                case 'deviceVersion': return getDeviceVersion();
                case 'deviceUseragent': return getDeviceUseragent();
                case 'publicKey': return getPublicKey();
                case 'privateKey': return getPrivateKey();
                default: return child.value;
            }
          });
        } else {
            switch (node.type) {
                case 'uuid': value = getUUID(); break;
                case 'deviceModel': value = getDeviceModel(); break;
                case 'devicePlatform': value = getDevicePlatform(); break;
                case 'deviceVersion': value = getDeviceVersion(); break;
                case 'deviceUseragent': value = getDeviceUseragent(); break;
                case 'publicKey': value = getPublicKey(); break;
                case 'privateKey': value = getPrivateKey(); break;
                default: value = node.value; break;
            }
        }
        result[node.key] = value;
      });
      return result;
    };
    return processPayload(payload);
  };

  const payloadString = JSON.stringify(generateFinalPayload(), null, 2);

  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-white font-sans">
      <div className="flex flex-grow overflow-hidden">
        {/* Left Panel: Component Palette */}
        <aside className="w-1/4 p-4 border-r border-gray-800 flex flex-col items-center">
          <h2 className="text-2xl font-bold mb-6 text-indigo-400">Components</h2>
          <div className="w-full space-y-4">
            {['string', 'number', 'boolean', 'object', 'array', 'uuid', 'deviceModel', 'devicePlatform', 'deviceVersion', 'deviceUseragent', 'publicKey', 'privateKey'].map(type => (
              <div
                key={type}
                className="bg-gray-800 text-center p-4 rounded-lg cursor-grab shadow-lg hover:bg-gray-700 transition-colors duration-200"
                draggable="true"
                onDragStart={(e) => handleDragStart(e, type as PayloadComponent['type'])}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </div>
            ))}
          </div>
        </aside>

        {/* Center Panel: Designer/Canvas */}
        <main
          className="flex-grow p-6 overflow-auto bg-gray-900 transition-colors duration-200"
          onDrop={(e: React.DragEvent<HTMLDivElement>) => handleDrop(e)}
          onDragOver={handleDragOver}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-200">Payload Designer</h2>
            <button
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-200 transform hover:scale-105"
              onClick={() => {
                showMessageBox("Payload Generated:\n\n" + payloadString);
                console.log(generateFinalPayload());
              }}
            >
              Generate Payload
            </button>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg min-h-[500px] border-4 border-dashed border-gray-700 transition-colors duration-200">
            {payload.length === 0 ? (
              <p className="text-center text-gray-500 italic p-8">
                Drag and drop components here to build your payload.
              </p>
            ) : (
              payload.map(renderComponent)
            )}
          </div>
        </main>

        {/* Right Panel: Configuration */}
        <aside className="w-1/4 p-4 border-l border-gray-800">
          <h2 className="text-2xl font-bold mb-6 text-indigo-400">Configuration</h2>
          {selectedComponent ? (
            <div className="space-y-4">
              <div className="flex flex-col">
                <label className="text-gray-400 mb-1">Key</label>
                <input
                  type="text"
                  value={selectedComponent.key}
                  onChange={(e) => handleUpdateComponent({ key: e.target.value })}
                  className="bg-gray-700 text-white p-2 rounded-md outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {selectedComponent.type !== 'object' && selectedComponent.type !== 'array' && (
                <div className="flex flex-col">
                  <label className="text-gray-400 mb-1">Value</label>
                  {selectedComponent.type === 'string' && (
                    <input
                      type="text"
                      value={selectedComponent.value as string || ''}
                      onChange={(e) => handleUpdateComponent({ value: e.target.value })}
                      className="bg-gray-700 text-white p-2 rounded-md outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  )}
                  {selectedComponent.type === 'number' && (
                    <input
                      type="number"
                      value={selectedComponent.value as number || 0}
                      onChange={(e) => handleUpdateComponent({ value: parseFloat(e.target.value) })}
                      className="bg-gray-700 text-white p-2 rounded-md outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  )}
                  {selectedComponent.type === 'boolean' && (
                    <select
                      value={selectedComponent.value === true ? 'true' : 'false'}
                      onChange={(e) => handleUpdateComponent({ value: e.target.value === 'true' })}
                      className="bg-gray-700 text-white p-2 rounded-md outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="true">true</option>
                      <option value="false">false</option>
                    </select>
                  )}
                  {['uuid', 'deviceModel', 'devicePlatform', 'deviceVersion', 'deviceUseragent', 'publicKey', 'privateKey'].includes(selectedComponent.type) && (
                    <p className="bg-gray-700 text-gray-400 italic p-2 rounded-md">
                      Value generated at runtime
                    </p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <p className="text-gray-500 italic text-center p-4">
              Select a component on the left to configure it.
            </p>
          )}
        </aside>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4">
          <div className="bg-gray-800 p-8 rounded-lg shadow-2xl max-w-lg w-full text-center border border-gray-700">
            <h3 className="text-xl font-bold mb-4 text-indigo-400">Generated Payload</h3>
            <pre className="bg-gray-900 text-green-300 p-4 rounded-md overflow-auto max-h-96 text-left whitespace-pre-wrap break-all">
              {modalMessage}
            </pre>
            <button
              onClick={() => setShowModal(false)}
              className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
