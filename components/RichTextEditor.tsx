import React, { useEffect, useRef, useState } from 'react';

interface RichTextEditorProps {
    value: string;
    onChange: (value: string) => void;
    label: string;
    placeholder?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, label, placeholder }) => {
    const editorRef = useRef<HTMLDivElement>(null);
    const colorInputRef = useRef<HTMLInputElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    
    // 'visual' = WYSIWYG, 'text' = HTML Source
    const [mode, setMode] = useState<'visual' | 'text'>('visual');
    const [showSecondRow, setShowSecondRow] = useState(true); // Default open like screenshot
    const [showTableOptions, setShowTableOptions] = useState(false);
    
    // Modals for Media and Form
    const [showMediaModal, setShowMediaModal] = useState(false);
    const [showFormModal, setShowFormModal] = useState(false);
    const [mediaUrl, setMediaUrl] = useState('https://');
    const [selectedForm, setSelectedForm] = useState('admission_inquiry');
    const [isUploading, setIsUploading] = useState(false);

    // Toolbar Active States
    const [activeFormats, setActiveFormats] = useState<Record<string, boolean>>({});
    const [currentBlock, setCurrentBlock] = useState('p');
    const [currentFontSize, setCurrentFontSize] = useState('3');

    // Sync external value changes (only when not editing to prevent cursor jumps)
    useEffect(() => {
        if (mode === 'visual' && editorRef.current) {
            const currentHTML = editorRef.current.innerHTML;
            const normalizedValue = value || '';
            
            // Only update if the content is truly different and the user is not focused
            if (currentHTML !== normalizedValue && document.activeElement !== editorRef.current) {
                editorRef.current.innerHTML = normalizedValue;
            }
        }
    }, [value, mode]);

    // Update Toolbar Active States (Bold, Italic, etc.)
    const updateToolbarState = () => {
        if (mode === 'text' || !editorRef.current) return;
        
        const formats: Record<string, boolean> = {};
        ['bold', 'italic', 'underline', 'strikethrough', 'justifyLeft', 'justifyCenter', 'justifyRight', 'insertUnorderedList', 'insertOrderedList', 'blockquote', 'unlink'].forEach(cmd => {
            formats[cmd] = document.queryCommandState(cmd);
        });
        setActiveFormats(formats);

        // Block Format (Heading, Paragraph)
        const block = document.queryCommandValue('formatBlock');
        setCurrentBlock(block ? block.toLowerCase() : 'p');

        // Font Size
        const size = document.queryCommandValue('fontSize');
        setCurrentFontSize(size || '3');
    };

    const handleInput = () => {
        if (editorRef.current) {
            const html = editorRef.current.innerHTML;
            onChange(html === '<br>' ? '' : html);
            updateToolbarState();
        }
    };

    const handleBlur = () => {
        handleInput();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            document.execCommand('insertHTML', false, '&nbsp;&nbsp;&nbsp;&nbsp;');
        }
    };

    const execCommand = (command: string, arg: string | undefined = undefined) => {
        if (mode === 'text') return;
        
        // Restore focus before executing
        if (editorRef.current) {
            editorRef.current.focus();
        }
        
        document.execCommand(command, false, arg);
        handleInput();
        updateToolbarState();
    };

    const handlePasteAsText = async () => {
        try {
            // Try modern API first
            const text = await navigator.clipboard.readText();
            execCommand('insertText', text);
        } catch (err) {
            // Fallback for browsers/environments blocking clipboard access (e.g. StackBlitz, Codesandbox preview)
            // We use a simple prompt to get the text from the user
            const text = prompt("Paste your text below to insert unformatted:");
            if (text) {
                execCommand('insertText', text);
            }
        }
    };

    // --- Special Inserts ---

    const insertTable = (style: 'simple' | 'striped' | 'bordered' | 'blue' | 'box') => {
        if (style === 'box') {
             const boxHTML = `
                <div class="bg-blue-50 border border-blue-200 rounded-xl p-6 my-6 shadow-sm">
                    <h3 class="text-lg font-bold text-blue-900 mb-2">About University</h3>
                    <p class="text-blue-800 text-sm leading-relaxed">
                        The college provides excellent infrastructure and expert faculty. Rated 4.8 stars by students, it offers a blend of theoretical knowledge and practical exposure.
                    </p>
                </div>
                <p><br/></p>
            `;
            execCommand('insertHTML', boxHTML);
            setShowTableOptions(false);
            return;
        }

        let tableClasses = "w-full border-collapse my-6 text-sm";
        let headerClasses = "text-left font-bold p-3 border-b";
        let cellClasses = "p-3 border-b";
        let tbodyClasses = "";

        if (style === 'simple') {
            tableClasses += " border-b border-gray-200";
            headerClasses += " bg-white text-gray-900 border-gray-200";
            cellClasses += " text-gray-600 border-gray-100";
        } else if (style === 'striped') {
            tableClasses += " border border-gray-200 rounded-lg overflow-hidden";
            headerClasses += " bg-gray-100 text-gray-700 border-gray-200";
            cellClasses += " text-gray-600 border-gray-200";
            tbodyClasses = "[&>tr:nth-child(even)]:bg-gray-50";
        } else if (style === 'bordered') {
            tableClasses += " border border-gray-300";
            headerClasses += " bg-gray-50 text-gray-900 border border-gray-300";
            cellClasses += " border border-gray-300 text-gray-700";
        } else if (style === 'blue') {
            tableClasses += " border border-blue-200 rounded-lg overflow-hidden";
            headerClasses += " bg-blue-100 text-blue-900 border-blue-200";
            cellClasses += " text-blue-800 border-blue-100";
            tbodyClasses = "[&>tr:nth-child(even)]:bg-blue-50";
        }

        const rowContent = `
            <tr>
                <td class="${cellClasses}">Feature 1</td>
                <td class="${cellClasses}">Details</td>
                <td class="${cellClasses}">Good</td>
            </tr>
            <tr>
                <td class="${cellClasses}">Feature 2</td>
                <td class="${cellClasses}">Details</td>
                <td class="${cellClasses}">Better</td>
            </tr>
        `;

        const tableHTML = `
            <div class="overflow-x-auto my-4">
                <table class="${tableClasses}">
                    <thead>
                        <tr>
                            <th class="${headerClasses}">Parameter</th>
                            <th class="${headerClasses}">Description</th>
                            <th class="${headerClasses}">Rating</th>
                        </tr>
                    </thead>
                    <tbody class="${tbodyClasses}">
                        ${rowContent}
                    </tbody>
                </table>
            </div>
            <p><br/></p>
        `;
        execCommand('insertHTML', tableHTML);
        setShowTableOptions(false);
    };

    const handleInsertMedia = () => {
        if (mediaUrl && mediaUrl !== 'https://') {
            execCommand('insertHTML', `<img src="${mediaUrl}" class="max-w-full h-auto rounded-lg shadow-sm my-4 border border-gray-100" />`);
            setShowMediaModal(false);
            setMediaUrl('https://');
        }
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        const reader = new FileReader();
        reader.onload = (event) => {
            const base64 = event.target?.result as string;
            setMediaUrl(base64);
            setIsUploading(false);
        };
        reader.onerror = () => {
            alert("Failed to read file");
            setIsUploading(false);
        };
        reader.readAsDataURL(file);
    };

    const handleInsertForm = () => {
        const formPlaceholder = `
            <div class="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 my-6 flex flex-col items-center justify-center text-gray-500" data-form-id="${selectedForm}">
                <i class="fas fa-list-alt text-3xl mb-2"></i>
                <p class="font-bold text-sm">Form Placeholder: ${selectedForm.replace(/_/g, ' ').toUpperCase()}</p>
                <p class="text-xs">This form will be rendered on the live website.</p>
            </div>
            <p><br/></p>
        `;
        execCommand('insertHTML', formPlaceholder);
        setShowFormModal(false);
    };

    const insertSpecialChar = () => execCommand('insertText', 'Ω');

    // --- Components ---

    const ToolbarButton = ({ icon, cmd, arg, title, activeLabel, label: btnLabel }: any) => {
        const isActive = activeFormats[cmd] || (activeLabel && activeLabel === cmd);
        
        return (
            <button 
                type="button" 
                onMouseDown={(e) => { 
                    e.preventDefault(); // Prevents focus loss from editor
                    typeof cmd === 'function' ? cmd() : execCommand(cmd, arg); 
                }}
                className={`min-w-[34px] h-[34px] px-1.5 flex items-center justify-center rounded border border-transparent hover:border-gray-300 hover:bg-gray-100 transition text-gray-600 text-sm ${isActive ? 'bg-gray-200 border-gray-300 shadow-inner text-black' : ''}`}
                title={title}
            >
                {icon ? <i className={`fas ${icon}`}></i> : <span className="font-bold text-xs">{btnLabel}</span>}
            </button>
        );
    };

    return (
        <div className="flex flex-col font-sans relative border border-gray-300 rounded shadow-sm overflow-hidden">
            {/* Modals */}
            {showMediaModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-800">Insert Media</h3>
                            <button onClick={() => setShowMediaModal(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="flex flex-col gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Upload from Computer</label>
                                    <div 
                                        onClick={() => fileInputRef.current?.click()}
                                        className="border-2 border-dashed border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition group"
                                    >
                                        <input 
                                            ref={fileInputRef}
                                            type="file" 
                                            className="hidden" 
                                            accept="image/*"
                                            onChange={handleFileUpload}
                                        />
                                        <i className={`fas ${isUploading ? 'fa-spinner fa-spin' : 'fa-cloud-upload-alt'} text-2xl text-gray-400 group-hover:text-blue-500 mb-2`}></i>
                                        <p className="text-xs text-gray-500 font-medium">Click to select or drag and drop</p>
                                        {mediaUrl.startsWith('data:image') && (
                                            <div className="mt-2 text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded">
                                                Image Ready to Insert
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-200"></div>
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-white px-2 text-gray-400">Or use URL</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Image URL</label>
                                    <input 
                                        type="text" 
                                        value={mediaUrl.startsWith('data:image') ? '' : mediaUrl} 
                                        onChange={(e) => setMediaUrl(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button onClick={() => { setShowMediaModal(false); setMediaUrl('https://'); }} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50">Cancel</button>
                                <button 
                                    onClick={handleInsertMedia} 
                                    disabled={!mediaUrl || mediaUrl === 'https://' || isUploading}
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isUploading ? 'Processing...' : 'Insert Image'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showFormModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-800">Add Form</h3>
                            <button onClick={() => setShowFormModal(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Select Form</label>
                                <select 
                                    value={selectedForm}
                                    onChange={(e) => setSelectedForm(e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                >
                                    <option value="admission_inquiry">Admission Inquiry Form</option>
                                    <option value="contact_us">General Contact Form</option>
                                    <option value="scholarship_apply">Scholarship Application</option>
                                    <option value="callback_request">Request a Callback</option>
                                </select>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button onClick={() => setShowFormModal(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50">Cancel</button>
                                <button onClick={handleInsertForm} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-200">Insert Form</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Top Bar: Add Media and Tabs */}
            <div className="flex justify-between items-end bg-gray-50 border-b border-gray-200">
                <div className="flex">
                    <button type="button" onClick={() => setShowMediaModal(true)} className="flex items-center gap-2 bg-transparent text-gray-700 hover:bg-white px-4 py-2 text-xs font-bold transition border-r border-gray-200">
                        <i className="fas fa-camera text-blue-500"></i> Add Media
                    </button>
                    <button type="button" onClick={() => setShowFormModal(true)} className="flex items-center gap-2 bg-transparent text-gray-700 hover:bg-white px-4 py-2 text-xs font-bold transition border-r border-gray-200">
                        <i className="fas fa-list-alt text-orange-500"></i> Add Form
                    </button>
                </div>
                
                <div className="flex">
                    <button 
                        type="button"
                        onClick={() => setMode('visual')}
                        className={`px-4 py-2 text-xs font-bold transition border-l border-gray-200 ${mode === 'visual' ? 'bg-white text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Visual
                    </button>
                    <button 
                        type="button"
                        onClick={() => setMode('text')}
                        className={`px-4 py-2 text-xs font-bold transition border-l border-gray-200 ${mode === 'text' ? 'bg-white text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Text
                    </button>
                </div>
            </div>

            {/* Editor Container */}
            <div className="bg-white flex flex-col">
                
                {/* Classic Toolbar (Only in Visual Mode) */}
                {mode === 'visual' && (
                    <div className="bg-gray-50 px-2 py-1.5 flex flex-col gap-1 border-b border-gray-200">
                        
                        {/* Row 1 */}
                        <div className="flex flex-wrap items-center gap-1">
                            <ToolbarButton icon="fa-bold" cmd="bold" title="Bold (Ctrl+B)" />
                            <ToolbarButton icon="fa-italic" cmd="italic" title="Italic (Ctrl+I)" />
                            
                            <div className="w-px h-5 bg-gray-300 mx-1"></div>
                            
                            <ToolbarButton icon="fa-list-ul" cmd="insertUnorderedList" title="Bulleted list" />
                            <ToolbarButton icon="fa-list-ol" cmd="insertOrderedList" title="Numbered list" />
                            
                            <div className="w-px h-5 bg-gray-300 mx-1"></div>

                            <ToolbarButton icon="fa-quote-left" cmd="formatBlock" arg="blockquote" title="Blockquote" activeLabel={currentBlock === 'blockquote' ? 'blockquote' : ''} />
                            
                            <div className="w-px h-5 bg-gray-300 mx-1"></div>

                            <ToolbarButton icon="fa-align-left" cmd="justifyLeft" title="Align left" />
                            <ToolbarButton icon="fa-align-center" cmd="justifyCenter" title="Align center" />
                            <ToolbarButton icon="fa-align-right" cmd="justifyRight" title="Align right" />
                            
                            <div className="w-px h-5 bg-gray-300 mx-1"></div>

                            <ToolbarButton icon="fa-link" cmd={() => { const url = prompt('Enter URL'); if(url) execCommand('createLink', url); }} title="Insert/edit link" />
                            <ToolbarButton icon="fa-unlink" cmd="unlink" title="Remove link" />
                            <ToolbarButton btnLabel="Read More" cmd={() => execCommand('insertHTML', '<!--more-->')} title="Insert Read More tag" />
                            
                            <div className="ml-auto flex items-center">
                                <ToolbarButton 
                                    icon="fa-keyboard" 
                                    cmd={() => setShowSecondRow(!showSecondRow)} 
                                    title="Toolbar Toggle" 
                                    activeLabel={showSecondRow ? 'toolbar_toggle' : ''} // This is tricky, simplified
                                />
                            </div>
                        </div>

                        {/* Row 2 (Kitchen Sink) */}
                        {showSecondRow && (
                            <div className="flex flex-wrap items-center gap-1 pt-1 mt-1">
                                <select 
                                    className="h-[34px] text-xs border border-gray-300 rounded px-2 bg-white text-gray-700 outline-none mr-1 w-32 cursor-pointer hover:border-gray-400"
                                    value={currentBlock}
                                    onChange={(e) => execCommand('formatBlock', e.target.value)}
                                >
                                    <option value="p">Paragraph</option>
                                    <option value="h1">Heading 1</option>
                                    <option value="h2">Heading 2</option>
                                    <option value="h3">Heading 3</option>
                                    <option value="h4">Heading 4</option>
                                    <option value="h5">Heading 5</option>
                                    <option value="h6">Heading 6</option>
                                    <option value="pre">Preformatted</option>
                                </select>

                                <ToolbarButton icon="fa-underline" cmd="underline" title="Underline (Ctrl+U)" />
                                <ToolbarButton icon="fa-align-justify" cmd="justifyFull" title="Justify" />
                                
                                <div className="w-px h-5 bg-gray-300 mx-1"></div>

                                {/* Text Color with hidden input */}
                                <div className="relative flex items-center justify-center">
                                    <button 
                                        type="button"
                                        onMouseDown={(e) => { e.preventDefault(); colorInputRef.current?.click(); }}
                                        className="min-w-[34px] h-[34px] px-1 flex items-center justify-center rounded border border-transparent hover:border-gray-300 hover:bg-gray-100 transition"
                                        title="Text color"
                                    >
                                        <div className="flex flex-col items-center">
                                            <span className="text-xs font-serif font-bold text-gray-600 leading-none">A</span>
                                            <div className="w-4 h-1 bg-black mt-0.5"></div>
                                        </div>
                                    </button>
                                    <input 
                                        ref={colorInputRef}
                                        type="color" 
                                        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" 
                                        onChange={(e) => execCommand('foreColor', e.target.value)}
                                    />
                                </div>

                                <ToolbarButton icon="fa-paste" cmd={handlePasteAsText} title="Paste as text" />
                                <ToolbarButton icon="fa-eraser" cmd="removeFormat" title="Clear formatting" />
                                <ToolbarButton icon="fa-omega" cmd={insertSpecialChar} title="Special character" />
                                
                                <div className="w-px h-5 bg-gray-300 mx-1"></div>

                                <ToolbarButton icon="fa-indent" cmd="indent" title="Increase indent" />
                                <ToolbarButton icon="fa-outdent" cmd="outdent" title="Decrease indent" />
                                
                                <div className="w-px h-5 bg-gray-300 mx-1"></div>

                                <ToolbarButton icon="fa-undo" cmd="undo" title="Undo" />
                                <ToolbarButton icon="fa-redo" cmd="redo" title="Redo" />
                                
                                <div className="relative ml-1">
                                    <button 
                                        type="button"
                                        onMouseDown={(e) => { e.preventDefault(); setShowTableOptions(!showTableOptions); }}
                                        className="min-w-[34px] h-[34px] px-1 flex items-center justify-center rounded border border-transparent hover:border-gray-300 hover:bg-gray-100 transition text-gray-600"
                                        title="Table"
                                    >
                                        <i className="fas fa-table text-sm"></i>
                                    </button>
                                    {showTableOptions && (
                                        <>
                                            <div className="fixed inset-0 z-30" onClick={() => setShowTableOptions(false)}></div>
                                            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 shadow-xl z-40 w-40 py-1">
                                                <button className="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 text-gray-700" onMouseDown={(e) => { e.preventDefault(); insertTable('simple'); }}>Simple Table</button>
                                                <button className="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 text-gray-700" onMouseDown={(e) => { e.preventDefault(); insertTable('striped'); }}>Striped Table</button>
                                                <button className="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 text-gray-700" onMouseDown={(e) => { e.preventDefault(); insertTable('bordered'); }}>Bordered Table</button>
                                                <button className="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 text-gray-700" onMouseDown={(e) => { e.preventDefault(); insertTable('blue'); }}>Blue Data Table</button>
                                                <div className="border-t border-gray-100 my-1"></div>
                                                <button className="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 text-blue-700 font-bold" onMouseDown={(e) => { e.preventDefault(); insertTable('box'); }}>Info Box</button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Editor Content Area */}
                <div className="relative min-h-[300px] cursor-text overflow-y-auto bg-white">
                    <div className="w-full bg-white min-h-[400px] relative group">
                        {mode === 'visual' ? (
                            <div className="relative w-full h-full">
                                <div 
                                    ref={editorRef}
                                    contentEditable={true}
                                    suppressContentEditableWarning={true}
                                    className="w-full h-full min-h-[400px] p-4 md:p-10 outline-none max-w-none text-gray-800 leading-relaxed caret-orange-500 prose prose-blue prose-lg text-left"
                                    style={{ direction: 'ltr', textAlign: 'left' }}
                                    onInput={handleInput}
                                    onBlur={handleBlur}
                                    onMouseUp={updateToolbarState}
                                    onKeyUp={updateToolbarState}
                                    onKeyDown={handleKeyDown}
                                />
                            </div>
                        ) : (
                            <textarea
                                value={value}
                                onChange={(e) => onChange(e.target.value)}
                                className="w-full h-full min-h-[400px] p-4 md:p-10 font-mono text-sm text-gray-800 bg-white border-none outline-none resize-none"
                                placeholder="Enter HTML code here..."
                            />
                        )}
                    </div>
                </div>
            </div>
            
            {/* Footer Word Count */}
            <div className="px-3 py-1 flex justify-between items-center text-[11px] text-gray-600 bg-gray-50">
                <div className="flex gap-2">
                    <span>p</span>
                </div>
                <div>
                    <span>{value.replace(/<[^>]*>/g, '').length} characters</span>
                </div>
            </div>
        </div>
    );
};

export default RichTextEditor;