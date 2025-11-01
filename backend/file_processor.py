import PyPDF2
import docx
import pptx
import io
from typing import Tuple

def extract_text_from_pdf(file_content: bytes) -> str:
    """Extract text from PDF file"""
    try:
        pdf_file = io.BytesIO(file_content)
        pdf_reader = PyPDF2.PdfReader(pdf_file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        return text.strip()
    except Exception as e:
        raise Exception(f"Error extracting PDF: {str(e)}")

def extract_text_from_docx(file_content: bytes) -> str:
    """Extract text from DOCX file"""
    try:
        doc_file = io.BytesIO(file_content)
        doc = docx.Document(doc_file)
        text = "\n".join([para.text for para in doc.paragraphs])
        return text.strip()
    except Exception as e:
        raise Exception(f"Error extracting DOCX: {str(e)}")

def extract_text_from_pptx(file_content: bytes) -> str:
    """Extract text from PPTX file"""
    try:
        ppt_file = io.BytesIO(file_content)
        presentation = pptx.Presentation(ppt_file)
        text = ""
        for slide in presentation.slides:
            for shape in slide.shapes:
                if hasattr(shape, "text"):
                    text += shape.text + "\n"
        return text.strip()
    except Exception as e:
        raise Exception(f"Error extracting PPTX: {str(e)}")

def extract_text_from_txt(file_content: bytes) -> str:
    """Extract text from TXT file"""
    try:
        return file_content.decode('utf-8').strip()
    except Exception as e:
        raise Exception(f"Error extracting TXT: {str(e)}")

def process_file(filename: str, file_content: bytes) -> Tuple[str, str]:
    """Process uploaded file and extract text content"""
    file_lower = filename.lower()
    
    if file_lower.endswith('.pdf'):
        return 'pdf', extract_text_from_pdf(file_content)
    elif file_lower.endswith('.docx'):
        return 'docx', extract_text_from_docx(file_content)
    elif file_lower.endswith('.pptx'):
        return 'pptx', extract_text_from_pptx(file_content)
    elif file_lower.endswith('.txt'):
        return 'txt', extract_text_from_txt(file_content)
    else:
        raise Exception(f"Unsupported file type: {filename}")