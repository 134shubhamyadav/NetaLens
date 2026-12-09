from typing import Optional
from fastapi import APIRouter, Query, HTTPException, status
from pydantic import BaseModel

router = APIRouter()

class LegalSectionExplanation(BaseModel):
    section: str
    act_title: str
    bilingual_title_en: str
    bilingual_title_hi: str
    simple_explanation_en: str
    simple_explanation_hi: str
    cognizable: bool
    bailable: bool
    maximum_punishment: str
    civic_context: str

EXPLANATION_REGISTRY = {
    "143": LegalSectionExplanation(
        section="Section 143 IPC",
        act_title="Indian Penal Code, 1860 (Bharatiya Nyaya Sanhita Section 189)",
        bilingual_title_en="Punishment for Unlawful Assembly",
        bilingual_title_hi="विधि विरुद्ध जनसमूह में शामिल होने की सजा",
        simple_explanation_en="Applies when a group of five or more people assemble for an unauthorized purpose, frequently applied to political rallies, dharnas, or street demonstrations held without prior police clearance.",
        simple_explanation_hi="यह धारा तब लागू होती है जब पांच या अधिक लोग बिना पुलिस अनुमति के सार्वजनिक प्रदर्शन, धरना या विरोध प्रदर्शन में एकत्र होते हैं।",
        cognizable=True,
        bailable=True,
        maximum_punishment="Imprisonment up to 6 months, or fine, or both",
        civic_context="Extremely common in civic and political careers during democratic demonstrations. Does not involve moral turpitude or violence unless accompanied by rioting sections."
    ),
    "188": LegalSectionExplanation(
        section="Section 188 IPC",
        act_title="Indian Penal Code, 1860 (Bharatiya Nyaya Sanhita Section 223)",
        bilingual_title_en="Disobedience to Order Promulgated by Public Servant",
        bilingual_title_hi="सरकारी कर्मचारी के वैध आदेश का उल्लंघन",
        simple_explanation_en="Pertains to violating regulatory orders such as Section 144 curfew restrictions, pandemic lockdown guidelines, or sound decibel rules during election campaigning.",
        simple_explanation_hi="यह धारा धारा 144, चुनावी आचार संहिता या सार्वजनिक पाबंदियों के उल्लंघन पर दर्ज की जाती है।",
        cognizable=True,
        bailable=True,
        maximum_punishment="Imprisonment up to 1 month (or 6 months if endangering life), or fine",
        civic_context="Standard procedural charge registered during campaign roadshows, rallies exceeding time limits, or peaceful assembly."
    ),
    "500": LegalSectionExplanation(
        section="Section 500 IPC",
        act_title="Indian Penal Code, 1860 (Bharatiya Nyaya Sanhita Section 356)",
        bilingual_title_en="Punishment for Criminal Defamation",
        bilingual_title_hi="मानहानि (अपमानजनक बयान) के लिए सजा",
        simple_explanation_en="Pertains to making statements or speeches alleged to harm the reputation of another person, political rival, or entity.",
        simple_explanation_hi="राजनीतिक भाषणों या बयानों से किसी की प्रतिष्ठा को नुकसान पहुंचाने के आरोपों में दर्ज की जाने वाली धारा।",
        cognizable=False,
        bailable=True,
        maximum_punishment="Simple imprisonment up to 2 years, or fine, or both",
        civic_context="Commonly used between opposing political figures regarding election campaign speeches or press conferences."
    )
}

@router.get("/explain/legal", response_model=LegalSectionExplanation)
async def explain_legal_section(
    section: str = Query(..., description="Legal section query, e.g. '143', '188', '500', 'IPC 143'")
):
    """Provides plain-language bilingual breakdown of criminal legal sections."""
    key = "".join(filter(str.isdigit, section))
    if key in EXPLANATION_REGISTRY:
        return EXPLANATION_REGISTRY[key]
    
    # Return generic fallback
    return LegalSectionExplanation(
        section=f"Section {section}",
        act_title="Indian Penal Code / Bharatiya Nyaya Sanhita",
        bilingual_title_en="Statutory Penal Provision",
        bilingual_title_hi="वैधानिक दंड प्रावधान",
        simple_explanation_en=f"Statutory provision referenced in election declaration under {section}.",
        simple_explanation_hi=f"चुनाव हलफनामे में संदर्भित वैधानिक धारा {section}.",
        cognizable=False,
        bailable=True,
        maximum_punishment="Subject to judicial determination",
        civic_context="Public record under judicial scrutiny; innocent until proven guilty in a court of law."
    )
