import json,sys,unicodedata
from pathlib import Path
from email.utils import parsedate_to_datetime
import xml.etree.ElementTree as ET
from urllib.request import urlopen
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
groups=['cena koszt wycena ile kosztuje bateria koszt wymiany oferta cennik li ion modernizacja konwersja ile zapłacę cena baterii стоимость сколько стоит цена литий','naprawa regeneracja wymiana modułów naprawić moduł ogniwa regenerować naprawić baterię ремонт восстановление замена модулей','objawy diagnostyka diagnoza awaria błąd błędy check hybrid system kontrolka usterka błąd hybrydy diagnozowanie ошибка диагностика ошибки','kontakt telefon adres warszawa serwis umów termin rezerwacja wizyta whatsapp gdzie jesteście zadzwonić kontakt z serwisem запись связаться сервис телефон','garaż rentgen pokaż baterię zobacz model zdjęcie zdjęcia 3d widok jak wygląda przewody falownik silnik gdzie bateria фото показать гараж инвертор','aktualności news wiadomości motoryzacja premiery nowości новости','części sklep przekaźnik sterownik ecu kaseta akcesoria kupić реле запчасти']
def norm(s):return ''.join(c for c in unicodedata.normalize('NFD',s.replace('ł','l')) if not unicodedata.combining(c))
x=[];y=[]
for i,g in enumerate(groups):
 for term in norm(g).split():
  if len(term)>=3:x.append(term);y.append(i)
v=TfidfVectorizer(analyzer='char_wb',ngram_range=(3,4),binary=True)
X=v.fit_transform(x)
m=LogisticRegression(C=18,class_weight='balanced').fit(X,y)
Path('src/intent.json').write_text(json.dumps({a:[round(v.idf_[j],3)]+m.coef_[:,j].round(3).tolist() for a,j in v.vocabulary_.items()},ensure_ascii=False))
out=[]
for site,url in [('Toyota','https://newsroom.toyota.eu/feed/'),('Lexus','https://newsroom.lexus.eu/feed/'),('Motor1','https://www.motor1.com/rss/news/all/')]:
 raw=Path('/tmp/'+url.split('/')[2]).read_bytes() if '--cached' in sys.argv else urlopen(url,timeout=25).read()
 for item in ET.fromstring(raw).findall('./channel/item')[:8]:
  link=item.findtext('link')
  if link.startswith(url.split('/',3)[0]+'//'+url.split('/')[2]+'/'):
   out.append([site,item.findtext('title'),link,int(parsedate_to_datetime(item.findtext('pubDate')).timestamp()*1000)])
print(len(out))
Path('src/headlines.json').write_text(json.dumps(out,ensure_ascii=False))
